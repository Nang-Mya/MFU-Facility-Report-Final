import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { useLanguage } from "@/context/LanguageContext";
import { Issue, IssueStatus, CATEGORIES, DORM_BUILDINGS } from "@/data/mockData";
import { SeverityBadge, StatusBadge, CategoryBadge } from "@/components/Badges";
import { CheckCircle2, MapPin, Clock, ChevronRight, X, ImageIcon, Filter, HelpCircle, AlertCircle } from "lucide-react";
import { formatNumber, getTimeAgo } from "@/lib/i18n";

const SEVERITY_ORDER = { high: 0, medium: 1, low: 2 };

function sortIssues(issues: Issue[]) {
  return [...issues].sort((a, b) => {
    const sv = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
    if (sv !== 0) return sv;
    return a.createdAt.getTime() - b.createdAt.getTime();
  });
}

type SortBy = "severity" | "date";

function applySorting(issues: Issue[], sortBy: SortBy): Issue[] {
  const sorted = [...issues];
  if (sortBy === "severity") {
    sorted.sort((a, b) => {
      const sv = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
      if (sv !== 0) return sv;
      return b.createdAt.getTime() - a.createdAt.getTime();
    });
  } else {
    sorted.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  return sorted;
}

// Using i18n.getTimeAgo for localized time strings

function IssueDetailModal({ issue, onClose, onStatusChange }: {
  issue: Issue;
  onClose: () => void;
  onStatusChange: (id: string, status: IssueStatus) => void;
}) {
  const { lang } = useLanguage();
  const descriptionText =
    typeof issue.description === "string"
      ? issue.description
      : issue.description[lang] || issue.description.en;

  const nextStatus: Record<IssueStatus, IssueStatus | null> = {
    submitted: "inprogress",
    inprogress: "resolved",
    resolved: null,
  };

  const nextLabel: Record<IssueStatus, { en: string; th: string }> = {
    submitted: { en: "Mark In Progress", th: "ทำเครื่องหมายกำลังดำเนินการ" },
    inprogress: { en: "Mark Resolved ✔️", th: "ทำเครื่องหมายว่าแก้ไขแล้ว ✔️" },
    resolved: { en: "Resolved", th: "แก้ไขแล้ว" },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-foreground/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full md:max-w-2xl bg-card rounded-t-2xl md:rounded-2xl p-5 md:p-8 pb-10 md:pb-8 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4 md:mb-6">
          <span className="font-mono text-sm md:text-base font-bold text-primary">{issue.id}</span>
          <button onClick={onClose} className="p-1 text-muted-foreground hover:bg-muted rounded-lg">
            <X className="h-5 w-5 md:h-6 md:w-6" />
          </button>
        </div>

        {issue.photoUrl && (
          <img src={issue.photoUrl} alt="" className="w-full h-40 md:h-60 object-cover rounded-xl mb-4 md:mb-6" />
        )}

        <div className="flex flex-wrap gap-2 mb-3 md:mb-4">
          <SeverityBadge severity={issue.severity} />
          <StatusBadge status={issue.status} />
          <CategoryBadge category={issue.category} />
        </div>

        <div className="flex items-center gap-1.5 text-sm md:text-base text-muted-foreground mb-3 md:mb-4 flex-wrap">
          <MapPin className="h-4 w-4 md:h-5 md:w-5" />
          <span className="font-semibold">{issue.building}</span>
          <span className="text-foreground font-semibold">• {lang === "th" ? `ห้อง ${formatNumber(issue.roomNumber, lang)}` : `Room ${formatNumber(issue.roomNumber, lang)}`}</span>
          <span>·</span>
          <Clock className="h-4 w-4 md:h-5 md:w-5" />
          <span>{getTimeAgo(issue.createdAt, lang)}</span>
        </div>

        <p className="text-sm md:text-base text-foreground leading-relaxed mb-4 md:mb-6">{descriptionText}</p>

        <p className="text-xs md:text-sm text-muted-foreground mb-4 md:mb-6">{lang === "th" ? "รหัสนักศึกษา:" : "Student ID:"} {formatNumber(issue.studentId, lang)}</p>

        {issue.status !== "resolved" && nextStatus[issue.status] && (
          <button
            onClick={() => {
              onStatusChange(issue.id, nextStatus[issue.status]!);
              onClose();
            }}
            className={`w-full rounded-xl py-3 md:py-4 text-sm md:text-base font-bold transition-all hover:opacity-90 active:scale-[0.98] ${
              issue.status === "inprogress"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground border border-border"
            }`}
          >
            {nextLabel[issue.status][lang]}
          </button>
        )}

        {issue.status === "resolved" && (
          <div className="flex items-center justify-center gap-2 py-3 md:py-4 rounded-xl bg-secondary text-secondary-foreground">
            <CheckCircle2 className="h-5 w-5" />
            <span className="text-sm md:text-base font-semibold">{lang === "th" ? "แก้ไขแล้ว" : "Issue Resolved"}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const { issues, updateIssueStatus, setCurrentView } = useApp();
  const { lang } = useLanguage();

  const getDescriptionText = (issue: Issue) =>
    typeof issue.description === "string"
      ? issue.description
      : issue.description[lang] || issue.description.en;

  const statLabels = {
    high: { en: "High Priority", th: "ความสำคัญสูง" },
    total: { en: "Active Issues", th: "เรื่องค้าง" },
    resolved: { en: "Resolved", th: "แก้ไขแล้ว" },
  } as const;
  const [selected, setSelected] = useState<Issue | null>(null);
  const [selectedDorm, setSelectedDorm] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<IssueStatus | "all">("all");
  const [sortBy, setSortBy] = useState<SortBy>("severity");
  const [showDormFilter, setShowDormFilter] = useState(false);

  const active = sortIssues(issues.filter((i) => i.status !== "resolved"));
  const resolved = issues.filter((i) => i.status === "resolved");

  // Apply status and dormitory filter to active issues
  const statusFiltered = selectedStatus !== "all" ? active.filter((i) => i.status === selectedStatus) : active;
  const filteredActive = selectedDorm ? statusFiltered.filter((i) => i.building === selectedDorm) : statusFiltered;

  // Apply sorting
  const sortedActive = applySorting(filteredActive, sortBy);

  const stats = {
    high: issues.filter((i) => i.severity === "high" && i.status !== "resolved").length,
    total: active.length,
    resolved: resolved.length,
  };

  const sortLabel = sortBy === "severity" ? "High → Low" : "Latest → Oldest";

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-8">
        {/* Guide Button */}
        <button
          onClick={() => setCurrentView("guide")}
          className="mb-6 md:mb-8 flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium text-sm md:text-base"
        >
          <HelpCircle className="h-4 w-4 md:h-5 md:w-5" />
          Admin Guide
        </button>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 md:grid-cols-3 gap-2 md:gap-4 mb-6 md:mb-8">
          <div className="bg-card card-shadow rounded-xl p-3 md:p-6 text-center">
            <p className="text-2xl md:text-4xl font-bold severity-high">{formatNumber(stats.high, lang)}</p>
            <p className="text-[10px] md:text-sm font-medium text-muted-foreground mt-0.5 md:mt-2">{statLabels.high[lang]}</p>
          </div>
          <div className="bg-card card-shadow rounded-xl p-3 md:p-6 text-center">
            <p className="text-2xl md:text-4xl font-bold text-foreground">{formatNumber(stats.total, lang)}</p>
            <p className="text-[10px] md:text-sm font-medium text-muted-foreground mt-0.5 md:mt-2">{statLabels.total[lang]}</p>
          </div>
          <div className="bg-card card-shadow rounded-xl p-3 md:p-6 text-center">
            <p className="text-2xl md:text-4xl font-bold severity-low">{formatNumber(stats.resolved, lang)}</p>
            <p className="text-[10px] md:text-sm font-medium text-muted-foreground mt-0.5 md:mt-2">{statLabels.resolved[lang]}</p>
          </div>
        </div>

        {/* Filter & Sort Controls */}
        {active.length > 0 && (
          <div className="mb-6 md:mb-8 space-y-4">
            <div className="flex flex-col md:flex-row gap-3 md:gap-4">
              {/* Dormitory Filter Button */}
              <div className="relative flex-1 md:flex-[1.2]">
                <button
                  onClick={() => setShowDormFilter(!showDormFilter)}
                  className="w-full flex items-center justify-between gap-3 bg-card card-shadow rounded-xl px-4 py-3 md:py-4 text-sm md:text-base font-medium text-foreground hover:bg-muted transition-colors border border-border/50"
                >
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 md:h-5 md:w-5" />
                    <span>{selectedDorm ? selectedDorm : lang === "th" ? "ทุกหอพัก" : "All Dorms"}</span>
                  </div>
                  <span className="text-sm md:text-base text-muted-foreground">▼</span>
                </button>

                {/* Dormitory Dropdown Menu */}
                {showDormFilter && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-card card-shadow rounded-xl z-40 max-h-48 md:max-h-64 overflow-y-auto border border-border">
                    <button
                      onClick={() => {
                        setSelectedDorm(null);
                        setShowDormFilter(false);
                      }}
                      className={`w-full text-left px-4 py-3 text-sm md:text-base hover:bg-muted transition-colors border-b border-border/30 ${
                        !selectedDorm ? "bg-primary/10 text-primary font-semibold" : ""
                      }`}
                    >
                      {lang === "th" ? "ทุกหอพัก" : "All Dorms"}
                    </button>
                    {DORM_BUILDINGS.map((building) => (
                      <button
                        key={building}
                        onClick={() => {
                          setSelectedDorm(building);
                          setShowDormFilter(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm md:text-base hover:bg-muted transition-colors ${
                          selectedDorm === building ? "bg-primary/10 text-primary font-semibold" : ""
                        }`}
                      >
                        {building}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Sort Toggle Button */}
              <button
                onClick={() => setSortBy(sortBy === "severity" ? "date" : "severity")}
                className="flex items-center justify-center gap-2 bg-card card-shadow rounded-xl px-4 py-3 md:py-4 text-sm md:text-base font-medium text-foreground hover:bg-muted transition-colors border border-border/50 whitespace-nowrap"
              >
                <Clock className="h-4 w-4 md:h-5 md:w-5" />
                <span className="hidden sm:inline">{sortLabel}</span>
                <span className="sm:hidden">{lang === "th" ? "เรียง" : "Sort"}</span>
              </button>
            </div>

            {selectedDorm && (
              <div className="text-sm text-muted-foreground bg-muted/50 px-3 py-2 rounded-lg border border-border/30">
                {lang === "th" 
                  ? `แสดง ${formatNumber(sortedActive.length, lang)} รายการใน ${selectedDorm}`
                  : `Showing ${formatNumber(sortedActive.length, lang)} issue${sortedActive.length !== 1 ? "s" : ""} in ${selectedDorm}`
                }
                <button
                  onClick={() => setSelectedDorm(null)}
                  className="ml-2 text-primary hover:underline font-medium"
                >
                  {lang === "th" ? "ล้าง" : "Clear"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Active Issues */}
        {sortedActive.length > 0 && (
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg md:text-xl font-semibold text-foreground flex items-center gap-2">
                <AlertCircle className="h-5 w-5 md:h-6 md:w-6 text-amber-500" />
                {lang === "th" ? "ปัญหาที่รอดำเนินการ" : "Active Issues"}
              </h2>
              <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                {formatNumber(sortedActive.length, lang)} {lang === "th" ? "รายการ" : "issue"}{sortedActive.length !== 1 ? (lang === "th" ? "" : "s") : ""}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {sortedActive.map((issue) => (
                <div
                  key={issue.id}
                  onClick={() => setSelected(issue)}
                  className="bg-card card-shadow rounded-xl overflow-hidden cursor-pointer active:scale-[0.99] transition-all hover:shadow-lg border border-border/50"
                >
                  <div className="flex flex-col md:flex-row gap-4 p-4 md:p-5">
                    {issue.photoUrl ? (
                      <img
                        src={issue.photoUrl}
                        alt=""
                        className="w-full md:w-20 h-32 md:h-20 rounded-lg object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-full md:w-20 h-32 md:h-20 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <ImageIcon className="h-8 w-8 text-muted-foreground opacity-40" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <SeverityBadge severity={issue.severity} />
                        <StatusBadge status={issue.status} />
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <MapPin className="h-4 w-4" />
                        <span className="font-medium">{issue.building}</span>
                        <span className="text-foreground font-semibold">• {lang === "th" ? `ห้อง ${formatNumber(issue.roomNumber, lang)}` : `Room ${formatNumber(issue.roomNumber, lang)}`}</span>
                      </div>
                      <p className="text-sm md:text-base text-foreground line-clamp-3 md:line-clamp-2 leading-relaxed">{getDescriptionText(issue)}</p>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
                        <span className="text-xs md:text-sm font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                          {issue.id}
                        </span>
                        <span className="text-xs md:text-sm text-muted-foreground">
                          {getTimeAgo(issue.createdAt, lang)}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0 self-start md:self-center hidden md:block" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Issues in Filter */}
        {sortedActive.length === 0 && active.length > 0 && (
          <div className="text-center py-16 md:py-20">
            <Filter className="h-12 w-12 md:h-16 md:w-16 text-muted-foreground mx-auto mb-4 opacity-30" />
            <h3 className="text-lg md:text-xl font-semibold text-muted-foreground mb-2">
              {lang === "th" ? "ไม่พบปัญหา" : "No issues found"}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground mb-4">
              {lang === "th" 
                ? `ไม่มีปัญหาที่ตรงกับตัวกรองใน${selectedDorm}`
                : `No issues match the current filters in ${selectedDorm}`
              }
            </p>
            <button
              onClick={() => setSelectedDorm(null)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              <Filter className="h-4 w-4" />
              {lang === "th" ? "ล้างตัวกรอง" : "Clear filters"}
            </button>
          </div>
        )}

        {/* Resolved */}
        {resolved.length > 0 && (
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg md:text-xl font-semibold text-muted-foreground flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6" />
                {lang === "th" ? "ปัญหาที่แก้ไขแล้ว" : "Completed Issues"}
              </h2>
              <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                {formatNumber(resolved.length, lang)} {lang === "th" ? "รายการ" : "issue"}{resolved.length !== 1 ? (lang === "th" ? "" : "s") : ""}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 opacity-75">
              {resolved.map((issue) => (
                <div
                  key={issue.id}
                  onClick={() => setSelected(issue)}
                  className="bg-card card-shadow rounded-xl cursor-pointer hover:opacity-80 transition-opacity border border-border/30"
                >
                  <div className="flex gap-3 p-4 md:p-5">
                    {issue.photoUrl ? (
                      <img src={issue.photoUrl} alt="" className="w-14 h-14 md:w-16 md:h-16 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-xs md:text-sm font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                          {issue.id}
                        </span>
                        <StatusBadge status={issue.status} showIcon={false} />
                      </div>
                      <div className="text-sm text-muted-foreground mb-1">{issue.building} · {CATEGORIES[issue.category]}</div>
                      <p className="text-sm text-foreground line-clamp-2 leading-relaxed">{getDescriptionText(issue)}</p>
                      <div className="text-xs text-muted-foreground mt-2">
                        {getTimeAgo(issue.createdAt, lang)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {issues.length === 0 && (
          <div className="text-center py-20 md:py-32">
            <CheckCircle2 className="h-16 w-16 md:h-20 md:w-20 text-muted-foreground mx-auto mb-4 opacity-30" />
            <h3 className="text-xl md:text-2xl font-semibold text-muted-foreground mb-3">
              {lang === "th" ? "ยังไม่มีปัญหาที่รายงาน" : "No issues reported yet"}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto">
              {lang === "th" 
                ? "เมื่อนักศึกษารายงานปัญหาแล้ว คุณจะเห็นรายการทั้งหมดที่นี่"
                : "When students report issues, you'll see all reports here to manage and resolve them."
              }
            </p>
          </div>
        )}
      </div>

      {selected && (
        <IssueDetailModal
          issue={selected}
          onClose={() => setSelected(null)}
          onStatusChange={updateIssueStatus}
        />
      )}
    </div>
  );
}
