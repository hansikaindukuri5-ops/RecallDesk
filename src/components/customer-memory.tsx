import { CheckCircle2, CircleAlert } from "lucide-react";

import { Chip } from "@/components/status-badge";
import type { CustomerMemory } from "@/data/mockMemories";
import { cn } from "@/lib/utils";

function Heading({ children, count }: { children: string; count?: number }) {
  return (
    <h3 className="text-[13px] font-semibold text-foreground">
      {children}
      {count !== undefined && <span className="ml-1 font-normal text-muted-foreground">({count})</span>}
    </h3>
  );
}

function Empty({ children }: { children: string }) {
  return <p className="mt-2 text-xs text-muted-foreground">{children}</p>;
}

/** The memory sections shown in the Conversations side panel and in a customer's profile. */
export function CustomerMemorySections({ memory }: { memory: CustomerMemory }) {
  return (
    <div className="space-y-5">
      <div>
        <Heading count={memory.previousInteractions.length}>Previous Interactions</Heading>
        {memory.previousInteractions.length === 0 ? (
          <Empty>No earlier interactions recorded.</Empty>
        ) : (
          <ul className="mt-2 space-y-2.5">
            {memory.previousInteractions.map((item) => (
              <li key={item.date + item.title} className="flex gap-2">
                <span
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full",
                    item.resolved ? "bg-success" : "bg-warning",
                  )}
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground">
                    {item.date} – {item.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.outcome} ({item.resolved ? "Resolved" : "Unresolved"})
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <Heading>Known Preferences</Heading>
        {memory.preferences.length === 0 ? (
          <Empty>No preferences learned yet.</Empty>
        ) : (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {memory.preferences.map((item) => (
              <Chip key={item}>{item}</Chip>
            ))}
          </div>
        )}
      </div>

      <div>
        <Heading>Previous Issues</Heading>
        {memory.previousIssues.length === 0 ? (
          <Empty>No issues on record.</Empty>
        ) : (
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-foreground/80">
            {memory.previousIssues.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <Heading>Successful Resolutions</Heading>
        {memory.successfulResolutions.length === 0 ? (
          <Empty>No successful resolutions yet.</Empty>
        ) : (
          <ul className="mt-2 space-y-2">
            {memory.successfulResolutions.map((item) => (
              <li key={item.title} className="flex gap-2 rounded-lg bg-success-soft p-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground">Resolved on {item.date}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <Heading>Unresolved Issues</Heading>
        {memory.unresolvedIssues.length === 0 ? (
          <Empty>Nothing outstanding.</Empty>
        ) : (
          <ul className="mt-2 space-y-2">
            {memory.unresolvedIssues.map((item) => (
              <li key={item} className="flex gap-2 rounded-lg bg-warning-soft p-2.5">
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-warning-strong" />
                <p className="text-xs font-medium text-foreground">{item}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="text-[11px] leading-snug text-muted-foreground">
        Sample data for demonstration. Not connected to a live memory service.
      </p>
    </div>
  );
}
