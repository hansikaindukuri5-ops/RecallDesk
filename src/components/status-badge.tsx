import type { IssueStatus } from "@/data/mockCustomers";
import { cn } from "@/lib/utils";

const styles: Record<IssueStatus, string> = {
  Open: "bg-secondary text-secondary-foreground",
  Pending: "bg-warning-soft text-warning-strong",
  Resolved: "bg-success-soft text-success-strong",
};

export function StatusBadge({ status, className }: { status: IssueStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        styles[status],
        className,
      )}
    >
      {status}
    </span>
  );
}

export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground/80",
        className,
      )}
    >
      {children}
    </span>
  );
}
