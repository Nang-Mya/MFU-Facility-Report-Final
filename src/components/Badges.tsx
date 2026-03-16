import { Severity, IssueStatus, Category } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";
import { getCategoryLabel, getSeverityLabel, getStatusLabel } from "@/lib/i18n";

interface SeverityBadgeProps {
  severity: Severity;
  showLabel?: boolean;
}

const SEVERITY_CONFIG: Record<Severity, { className: string }> = {
  low: { className: "severity-low" },
  medium: { className: "severity-medium" },
  high: { className: "severity-high" },
};

export function SeverityBadge({ severity, showLabel = true }: SeverityBadgeProps) {
  const { lang } = useLanguage();
  const config = SEVERITY_CONFIG[severity];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${config.className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {showLabel && getSeverityLabel(severity, lang)}
    </span>
  );
}

interface StatusBadgeProps {
  status: IssueStatus;
}

const STATUS_CONFIG: Record<IssueStatus, { className: string }> = {
  submitted: { className: "status-submitted" },
  inprogress: { className: "status-inprogress" },
  resolved: { className: "status-resolved" },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { lang } = useLanguage();
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${config.className}`}
    >
      {getStatusLabel(status, lang)}
    </span>
  );
}

interface CategoryBadgeProps {
  category: Category;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const { lang } = useLanguage();
  return (
    <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
      {getCategoryLabel(category, lang)}
    </span>
  );
}
