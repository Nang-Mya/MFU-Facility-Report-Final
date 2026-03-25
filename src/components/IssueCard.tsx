import { Issue } from "@/data/mockData";
import { SeverityBadge, StatusBadge } from "./Badges";
import { MapPin, ImageIcon } from "lucide-react";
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
      className={`bg-card card-shadow rounded-xl overflow-hidden ${onClick ? "cursor-pointer active:scale-[0.99] transition-transform" : ""}`}
    >
      {issue.photoUrl && (
        <div className="h-36 md:h-48 w-full overflow-hidden bg-muted">
          <img
            src={issue.photoUrl}
            alt="Issue photo"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="p-4 md:p-6">
        <div className="flex items-start justify-between gap-2 mb-2 md:mb-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-xs md:text-sm text-muted-foreground">
              <MapPin className="h-3 w-3 md:h-4 md:w-4 shrink-0" />
              <span className="font-medium">{issue.building || getUIText("unknownRoom", lang)}</span>
              <span className="text-foreground font-semibold">• {issue.roomNumber ? `${getUIText("roomNumber", lang)} ${formatNumber(issue.roomNumber, lang)}` : getUIText("unknownRoom", lang)}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <SeverityBadge severity={issue.severity} />
            <StatusBadge status={issue.status} />
          </div>
        </div>

        <p className="text-sm md:text-base font-medium text-foreground line-clamp-2 mb-2 md:mb-3">
          {descriptionText}
        </p>

        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs md:text-sm text-muted-foreground">
              {getCategoryLabel(issue.category, lang)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs md:text-sm text-muted-foreground">
            {!issue.photoUrl && <ImageIcon className="h-3 w-3 opacity-40" />}
            <span>{getTimeAgo(issue.createdAt, lang)}</span>
          </div>
        </div>

        <div className="mt-2 md:mt-3">
          <span className="text-xs md:text-sm font-mono text-muted-foreground">{issue.id}</span>
        </div>

        {actionSlot && <div className="mt-4 md:mt-6">{actionSlot}</div>}
      </div>
    </div>
  );
}
