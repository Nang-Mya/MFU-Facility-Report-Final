import { Issue } from "@/data/mockData";
import { SeverityBadge, StatusBadge } from "./Badges";
import { MapPin, ImageIcon, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCategoryLabel, getTimeAgo, formatNumber, getUIText } from "@/lib/i18n";

interface IssueCardProps {
  issue: Issue;
  onClick?: () => void;
  showActions?: boolean;
  actionSlot?: React.ReactNode;
}

// timeAgo is provided by i18n.getTimeAgo

export function IssueCard({ issue, onClick, actionSlot }: IssueCardProps) {
  const { lang } = useLanguage();
  const descriptionText =
    typeof issue.description === "string"
      ? issue.description
      : issue.description[lang] || issue.description.en;

  return (
    <div
      onClick={onClick}
      className={`bg-card card-shadow rounded-xl overflow-hidden border border-border/50 hover:border-border transition-colors ${onClick ? "cursor-pointer active:scale-[0.99] transition-transform" : ""}`}
    >
      {issue.photoUrl && (
        <div className="h-40 md:h-48 w-full overflow-hidden bg-muted relative">
          <img
            src={issue.photoUrl}
            alt="Issue photo"
            className="h-full w-full object-cover"
          />
          <div className="absolute top-3 right-3">
            <StatusBadge status={issue.status} size="md" />
          </div>
        </div>
      )}
      <div className="p-4 md:p-5">
        {/* Header with badges */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <SeverityBadge severity={issue.severity} />
            {!issue.photoUrl && <StatusBadge status={issue.status} />}
          </div>
          <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded-md">
            {issue.id}
          </span>
        </div>

        {/* Location info */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="font-medium">{issue.building || getUIText("unknownRoom", lang)}</span>
          {issue.roomNumber && (
            <>
              <span className="text-muted-foreground/60">•</span>
              <span className="font-semibold">{getUIText("roomNumber", lang)} {formatNumber(issue.roomNumber, lang)}</span>
            </>
          )}
        </div>

        {/* Description */}
        <p className="text-sm md:text-base font-medium text-foreground leading-relaxed mb-3 line-clamp-2">
          {descriptionText}
        </p>

        {/* Footer with category and time */}
        <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-border/30">
          <div className="flex items-center gap-2">
            <span className="text-xs md:text-sm text-muted-foreground bg-muted px-2 py-1 rounded-md">
              {getCategoryLabel(issue.category, lang)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs md:text-sm text-muted-foreground">
            {!issue.photoUrl && <ImageIcon className="h-3 w-3 opacity-40" />}
            <Clock className="h-3 w-3" />
            <span>{getTimeAgo(issue.createdAt, lang)}</span>
          </div>
        </div>

        {actionSlot && <div className="mt-4 md:mt-5">{actionSlot}</div>}
      </div>
    </div>
  );
}
