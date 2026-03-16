import { ChevronLeft, CheckCircle2, Clock, AlertCircle, Zap } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { getUIText } from "@/lib/i18n";

export function AdminGuidePage() {
  const { setCurrentView } = useApp();
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-4 md:py-8 relative">
        <div className="absolute top-4 right-4">
          <LanguageToggle />
        </div>
        {/* Back button */}
        <button
          onClick={() => setCurrentView("admin")}
          className="flex items-center gap-1 text-sm md:text-base text-muted-foreground mb-6 md:mb-8 hover:text-foreground transition"
        >
          <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
          {getUIText("backToDashboard", lang)}
        </button>

        <div className="space-y-8 md:space-y-12">
          {/* Header */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{getUIText("adminGuide", lang)}</h1>
            <p className="text-muted-foreground text-base md:text-lg">{getUIText("adminGuideSubtitle", lang)}</p>
          </div>

          {/* Overview */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("overview", lang)}</h2>
            <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
              <p className="text-foreground leading-relaxed">
                {getUIText("overviewDescription", lang)}
              </p>
            </div>
          </section>

          {/* Dashboard Navigation */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("dashboardNavigation", lang)}</h2>
            <div className="space-y-4">
              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <div className="flex items-start gap-3 md:gap-4 mb-3">
                  <AlertCircle className="h-5 w-5 md:h-6 md:w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground text-base md:text-lg mb-1">{getUIText("filterIssues", lang)}</h3>
                    <p className="text-muted-foreground">{getUIText("filterIssuesDescription", lang)}</p>
                    <ul className="text-muted-foreground text-sm mt-2 space-y-1 list-disc list-inside">
                      <li>{getUIText("buildingFilter", lang)}</li>
                      <li>{getUIText("categoryFilter", lang)}</li>
                      <li>{getUIText("statusFilter", lang)}</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <div className="flex items-start gap-3 md:gap-4 mb-3">
                  <Zap className="h-5 w-5 md:h-6 md:w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground text-base md:text-lg mb-1">{getUIText("sortOptions", lang)}</h3>
                    <p className="text-muted-foreground">
                      {getUIText("sortOptionsDescription", lang)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Issue Status Workflow */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("issueStatusWorkflow", lang)}</h2>
            <div className="space-y-3 md:space-y-4">
              <div className="bg-secondary/30 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="bg-yellow-500/20 text-yellow-600 rounded-full p-2 shrink-0">
                    <span className="text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{getUIText("submitted", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("submittedDescription", lang)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-500/10 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="bg-blue-500/20 text-blue-600 rounded-full p-2 shrink-0">
                    <span className="text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{getUIText("inProgress", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("inProgressDescription", lang)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="bg-green-500/20 text-green-600 rounded-full p-2 shrink-0">
                    <span className="text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{getUIText("resolved", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("resolvedDescription", lang)}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Viewing Issue Details */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("viewingIssueDetails", lang)}</h2>
            <div className="bg-card rounded-xl p-5 md:p-6 card-shadow space-y-4">
              <p className="text-foreground">{getUIText("viewingIssueDetailsDescription", lang)}</p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-0.5">•</span>
                  <span><strong>{getUIText("issueId", lang)}</strong> {getUIText("issueIdDescription", lang)}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-0.5">•</span>
                  <span><strong>{getUIText("buildingAndRoom", lang)}</strong> {getUIText("buildingAndRoomDescription", lang)}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-0.5">•</span>
                  <span><strong>{getUIText("severityBadge", lang)}</strong> {getUIText("severityBadgeDescription", lang)}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-0.5">•</span>
                  <span><strong>{getUIText("category", lang)}</strong> {getUIText("categoryDescription", lang)}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-0.5">•</span>
                  <span><strong>{getUIText("description", lang)}</strong> {getUIText("descriptionDetail", lang)}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-0.5">•</span>
                  <span><strong>{getUIText("photoEvidence", lang)}</strong> {getUIText("photoEvidenceDescription", lang)}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-0.5">•</span>
                  <span><strong>{getUIText("studentId", lang)}</strong> {getUIText("studentIdDescription", lang)}</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Best Practices */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("bestPractices", lang)}</h2>
            <div className="space-y-3 md:space-y-4">
              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  {getUIText("prioritizeBySeverity", lang)}
                </h3>
                <p className="text-muted-foreground">{getUIText("prioritizeBySeverityDescription", lang)}</p>
              </div>

              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  {getUIText("updateStatusPromptly", lang)}
                </h3>
                <p className="text-muted-foreground">{getUIText("updateStatusPromptlyDescription", lang)}</p>
              </div>

              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  {getUIText("reviewLocationDetails", lang)}
                </h3>
                <p className="text-muted-foreground">{getUIText("reviewLocationDetailsDescription", lang)}</p>
              </div>

              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  {getUIText("filterByBuilding", lang)}
                </h3>
                <p className="text-muted-foreground">{getUIText("filterByBuildingDescription", lang)}</p>
              </div>
            </div>
          </section>

          {/* Troubleshooting */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("troubleshooting", lang)}</h2>
            <div className="space-y-3 md:space-y-4">
              <div className="bg-destructive/10 rounded-xl p-5 md:p-6 border border-destructive/30">
                <h3 className="font-semibold text-foreground mb-2">{getUIText("issuesNotUpdating", lang)}</h3>
                <p className="text-muted-foreground text-sm">{getUIText("issuesNotUpdatingDescription", lang)}</p>
              </div>

              <div className="bg-destructive/10 rounded-xl p-5 md:p-6 border border-destructive/30">
                <h3 className="font-semibold text-foreground mb-2">{getUIText("cantSeeCertainIssues", lang)}</h3>
                <p className="text-muted-foreground text-sm">{getUIText("cantSeeCertainIssuesDescription", lang)}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
