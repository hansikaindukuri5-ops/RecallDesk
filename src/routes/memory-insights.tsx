import { createFileRoute } from "@tanstack/react-router";
import { Check, CircleCheck, Database, Layers, Minus, Users } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { Chip } from "@/components/status-badge";
import {
  mockComparison,
  mockLearningTimeline,
  mockMemoryStats,
  mockRecurringIssues,
  mockResolutionPatterns,
} from "@/data/mockMemories";

export const Route = createFileRoute("/memory-insights")({
  head: () => ({
    meta: [
      { title: "Memory Insights – RecallDesk" },
      { name: "description", content: "See what RecallDesk has learned: recurring issues, resolution patterns and the learning timeline." },
      { property: "og:title", content: "Memory Insights – RecallDesk" },
      { property: "og:description", content: "See what RecallDesk has learned: recurring issues, resolution patterns and the learning timeline." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MemoryInsightsPage,
});

const statIcons = {
  memories: { icon: Database, tone: "text-primary" },
  profiles: { icon: Users, tone: "text-info" },
  patterns: { icon: Layers, tone: "text-primary" },
  resolutions: { icon: CircleCheck, tone: "text-success" },
} as const;

function MemoryInsightsPage() {
  return (
    <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6">
      <PageHeader
        title="Memory Intelligence"
        subtitle="See how RecallDesk learns from every customer interaction."
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {mockMemoryStats.map((stat) => {
          const { icon: Icon, tone } = statIcons[stat.key];
          return (
            <Panel key={stat.key} className="flex items-center gap-3 p-4">
              <Icon className={`size-5 shrink-0 ${tone}`} />
              <div className="min-w-0">
                <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </Panel>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel className="p-5">
          <h2 className="text-sm font-semibold">Learning Timeline</h2>
          <ol className="mt-4">
            {mockLearningTimeline.map((step, index) => (
              <li key={step.title} className="relative flex gap-3 pb-5 last:pb-0">
                {index < mockLearningTimeline.length - 1 && (
                  <span className="absolute left-[7px] top-4 h-full w-px bg-primary/30" />
                )}
                <span className="relative mt-0.5 size-[15px] shrink-0 rounded-full border-2 border-primary bg-card" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.detail}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{step.date}</span>
              </li>
            ))}
          </ol>
        </Panel>

        <Panel className="p-5">
          <h2 className="text-sm font-semibold">Without Memory vs With RecallDesk</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border p-4">
              <h3 className="text-xs font-semibold text-destructive-strong">Without Memory</h3>
              <ul className="mt-3 space-y-2">
                {mockComparison.without.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-lg bg-destructive-soft px-3 py-2 text-xs font-medium"
                  >
                    <Minus className="size-3.5 shrink-0 text-destructive-strong" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-primary/30 p-4">
              <h3 className="text-xs font-semibold text-success-strong">With RecallDesk</h3>
              <ul className="mt-3 space-y-2">
                {mockComparison.with.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-lg bg-success-soft px-3 py-2 text-xs font-medium"
                  >
                    <Check className="size-3.5 shrink-0 text-success-strong" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel className="p-5">
          <h2 className="text-sm font-semibold">Recurring Issue Detection</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Issues reported by several customers in the last 30 days.
          </p>
          <ul className="mt-4 space-y-4">
            {mockRecurringIssues.map((item) => (
              <li key={item.issue}>
                <div className="flex items-center justify-between gap-3">
                  <p className="min-w-0 truncate text-sm font-medium">{item.issue}</p>
                  <Chip className="shrink-0">{item.category}</Chip>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${item.share}%` }} />
                  </div>
                  <span className="w-24 shrink-0 text-right text-xs text-muted-foreground">
                    {item.customers} customers
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="p-5">
          <h2 className="text-sm font-semibold">Successful Resolution Patterns</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Fixes that worked before and the issues they apply to.
          </p>
          <ul className="mt-4 divide-y divide-border">
            {mockResolutionPatterns.map((item) => (
              <li key={item.pattern} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-success-soft text-success-strong">
                  <CircleCheck className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.pattern}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    For: {item.appliesTo} • {item.cases} cases
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-success-strong">
                  {item.successRate}%
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <p className="text-xs text-muted-foreground">
        Figures on this page are sample data for demonstration and are not produced by a live memory
        service.
      </p>
    </main>
  );
}
