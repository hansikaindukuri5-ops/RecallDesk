import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  CircleAlert,
  CircleCheck,
  Layers,
  MessageCircle,
  Search,
  Sparkles,
  Users,
  Wifi,
  Wrench,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  Area,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CustomerAvatar } from "@/components/customer-avatar";
import { FilterSelect } from "@/components/filter-select";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { StatusBadge } from "@/components/status-badge";
import {
  mockInsights,
  mockIssueCategories,
  mockKpis,
  mockRecentConversations,
  mockVolume,
  type VolumeRange,
} from "@/data/mockAnalytics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview – RecallDesk" },
      {
        name: "description",
        content: "Today's support activity: conversation volume, memory insights and issue categories.",
      },
      { property: "og:title", content: "Overview – RecallDesk" },
      {
        property: "og:description",
        content: "Today's support activity: conversation volume, memory insights and issue categories.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Overview,
});

const kpiIcons = {
  conversations: { icon: MessageCircle, tone: "text-info" },
  remembered: { icon: Users, tone: "text-primary" },
  recurring: { icon: Layers, tone: "text-primary" },
  resolutions: { icon: CircleCheck, tone: "text-success" },
} as const;

const insightStyles = {
  primary: { icon: Wifi, box: "bg-secondary", iconTone: "text-primary" },
  success: { icon: Wrench, box: "bg-success-soft", iconTone: "text-success-strong" },
  warning: { icon: CircleAlert, box: "bg-warning-soft", iconTone: "text-warning-strong" },
} as const;

const tooltipStyle = {
  borderRadius: 10,
  border: "1px solid var(--border)",
  background: "var(--card)",
  fontSize: 12,
  boxShadow: "var(--shadow-card)",
};

function Overview() {
  const navigate = useNavigate();
  const [term, setTerm] = useState("");
  const [range, setRange] = useState<VolumeRange>("7d");

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    void navigate({ to: "/customers", search: { q: term.trim() || undefined } });
  };

  return (
    <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6">
      <PageHeader
        title="Good morning, Sarah 👋"
        subtitle="Here's what's happening with your customer support today."
      >
        <form onSubmit={handleSearch} role="search" className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            aria-label="Search customers"
            placeholder="Search customers…"
            className="h-9 w-56 rounded-lg border border-border bg-card pl-9 pr-3 text-sm outline-hidden placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
          />
        </form>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {mockKpis.map((kpi) => {
          const { icon: Icon, tone } = kpiIcons[kpi.key];
          return (
            <Panel key={kpi.key} className="p-4">
              <div className="flex items-start gap-3">
                <Icon className={`mt-0.5 size-5 shrink-0 ${tone}`} />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">{kpi.label}</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight">{kpi.value}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-1 text-xs">
                    <span className="inline-flex items-center font-medium text-success-strong">
                      <ArrowUp className="size-3" />
                      {kpi.delta}
                    </span>
                    {kpi.note && <span className="text-muted-foreground">{kpi.note}</span>}
                  </p>
                </div>
              </div>
            </Panel>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Panel className="p-5 lg:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold">Conversation Volume</h2>
            <FilterSelect
              label="Time range"
              value={range}
              onChange={(value) => setRange(value === "30d" ? "30d" : "7d")}
              options={[
                { value: "7d", label: "Last 7 days" },
                { value: "30d", label: "Last 30 days" },
              ]}
              className="w-36"
            />
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={mockVolume[range]} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="incomingFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                />
                <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "var(--border)" }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
                <Area
                  type="monotone"
                  dataKey="incoming"
                  name="Incoming"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  fill="url(#incomingFill)"
                  dot={{ r: 3, fill: "var(--card)", strokeWidth: 2 }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="resolved"
                  name="Resolved"
                  stroke="var(--success)"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "var(--card)", strokeWidth: 2 }}
                  activeDot={{ r: 5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel className="p-5 lg:col-span-2">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold">
            Insights from Customer Memory
            <Sparkles className="size-4 text-warning" />
          </h2>
          <ul className="mt-4 space-y-3">
            {mockInsights.map((insight) => {
              const style = insightStyles[insight.tone];
              return (
                <li key={insight.text} className={`flex items-center gap-3 rounded-xl p-3.5 ${style.box}`}>
                  <style.icon className={`size-5 shrink-0 ${style.iconTone}`} />
                  <p className="text-sm text-foreground">{insight.text}</p>
                </li>
              );
            })}
          </ul>
          <Link
            to="/memory-insights"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Open Memory Insights <ArrowRight className="size-3.5" />
          </Link>
        </Panel>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Panel className="p-5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Recent Conversations</h2>
            <Link
              to="/conversations"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View all <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="bg-muted/70 text-xs text-muted-foreground">
                  <th className="rounded-l-lg px-3 py-2 font-medium">Customer</th>
                  <th className="px-3 py-2 font-medium">Latest Issue</th>
                  <th className="px-3 py-2 font-medium">Last Interaction</th>
                  <th className="px-3 py-2 font-medium">Status</th>
                  <th className="rounded-r-lg px-3 py-2 font-medium">Memory</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mockRecentConversations.map((row) => (
                  <tr key={row.customerId}>
                    <td className="px-3 py-2.5">
                      <Link
                        to="/conversations"
                        search={{ c: row.customerId }}
                        className="flex items-center gap-2 font-medium hover:text-primary"
                      >
                        <CustomerAvatar name={row.name} size="sm" />
                        {row.name}
                      </Link>
                    </td>
                    <td className="px-3 py-2.5 text-foreground/80">{row.issue}</td>
                    <td className="px-3 py-2.5 text-muted-foreground">{row.lastInteraction}</td>
                    <td className="px-3 py-2.5">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex rounded-md bg-success-soft px-2 py-0.5 text-xs font-medium text-success-strong">
                        {row.memoryAvailable ? "Available" : "None"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel className="p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold">Issue Categories</h2>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-6">
            <div className="relative size-40 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockIssueCategories}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={76}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {mockIssueCategories.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => `${String(value)}%`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-semibold">248</span>
                <span className="text-xs text-muted-foreground">Total</span>
              </div>
            </div>
            <ul className="min-w-40 flex-1 space-y-2.5">
              {mockIssueCategories.map((entry) => (
                <li key={entry.name} className="flex items-center gap-2 text-sm">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="flex-1 text-foreground/80">{entry.name}</span>
                  <span className="font-medium">{entry.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>
    </main>
  );
}
