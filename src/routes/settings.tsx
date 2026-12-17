import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { CustomerAvatar } from "@/components/customer-avatar";
import { FilterSelect, type Option } from "@/components/filter-select";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { readString } from "@/lib/search-params";
import { cn } from "@/lib/utils";
import { saveSettings } from "@/services/api";

export const Route = createFileRoute("/settings")({
  validateSearch: (search: Record<string, unknown>): { tab?: string | undefined } => ({
    tab: readString(search, "tab"),
  }),
  head: () => ({
    meta: [
      { title: "Settings – RecallDesk" },
      { name: "description", content: "AI preferences, memory settings, notifications and team roles for RecallDesk." },
      { property: "og:title", content: "Settings – RecallDesk" },
      { property: "og:description", content: "AI preferences, memory settings, notifications and team roles for RecallDesk." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

const tabs = [
  { id: "ai", label: "AI Preferences" },
  { id: "memory", label: "Memory Settings" },
  { id: "notifications", label: "Notifications" },
  { id: "team", label: "Team" },
] as const;

const options = (values: string[]): Option[] => values.map((value) => ({ value, label: value }));

const initialSettings = {
  tone: "Friendly and Professional",
  length: "Detailed",
  language: "English",
  useMemory: true,
  suggestNext: true,
  retention: "1 year",
  autoSummarize: true,
  detectPatterns: true,
  storePreferences: true,
  emailAlerts: true,
  followUpReminders: true,
  weeklyDigest: false,
  digestDay: "Monday",
  team: [
    { name: "Sarah Johnson", email: "sarah.johnson@recalldesk.app", role: "Administrator" },
    { name: "Marcus Lee", email: "marcus.lee@recalldesk.app", role: "Support Agent" },
    { name: "Nina Patel", email: "nina.patel@recalldesk.app", role: "Support Agent" },
    { name: "Tom Becker", email: "tom.becker@recalldesk.app", role: "Viewer" },
  ],
};

type Settings = typeof initialSettings;
type ToggleKey = {
  [K in keyof Settings]: Settings[K] extends boolean ? K : never;
}[keyof Settings];
type SelectKey = {
  [K in keyof Settings]: Settings[K] extends string ? K : never;
}[keyof Settings];

function SettingsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [settings, setSettings] = useState<Settings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const active = tabs.find((tab) => tab.id === search.tab)?.id ?? "ai";

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSettings(settings);
      toast.success("Settings saved");
    } finally {
      setSaving(false);
    }
  };

  const toggle = (key: ToggleKey, title: string, description: string) => (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <Label htmlFor={key} className="text-sm font-medium">
          {title}
        </Label>
        <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch
        id={key}
        checked={settings[key]}
        onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, [key]: checked }))}
      />
    </div>
  );

  const select = (key: SelectKey, title: string, values: string[]) => (
    <div className="space-y-1.5">
      <Label htmlFor={key} className="text-xs font-medium text-muted-foreground">
        {title}
      </Label>
      <FilterSelect
        id={key}
        label={title}
        value={settings[key]}
        onChange={(value) => setSettings((prev) => ({ ...prev, [key]: value }))}
        options={options(values)}
      />
    </div>
  );

  return (
    <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6">
      <PageHeader
        title="Settings"
        subtitle="Customize your support experience and memory preferences."
      />

      <Panel className="mx-auto max-w-3xl p-5">
        <div role="tablist" aria-label="Settings sections" className="flex gap-1 overflow-x-auto border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls="settings-panel"
              onClick={() =>
                void navigate({
                  to: ".",
                  search: { tab: tab.id === "ai" ? undefined : tab.id },
                  replace: true,
                })
              }
              className={cn(
                "-mb-px shrink-0 border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                active === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div id="settings-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="space-y-5 pt-5">
          {active === "ai" && (
            <>
              <h2 className="text-sm font-semibold">AI Response Preferences</h2>
              {select("tone", "Response Tone", [
                "Friendly and Professional",
                "Formal",
                "Casual",
                "Concise and Direct",
              ])}
              {select("length", "Response Length", ["Brief", "Balanced", "Detailed"])}
              {select("language", "Response Language", ["English", "Hindi", "Spanish", "German"])}
              {toggle(
                "useMemory",
                "Use customer memory in every response",
                "Automatically retrieve relevant past interactions.",
              )}
              {toggle(
                "suggestNext",
                "Suggest next best action",
                "Provide recommended steps based on past resolutions.",
              )}
            </>
          )}

          {active === "memory" && (
            <>
              <h2 className="text-sm font-semibold">Memory Settings</h2>
              {select("retention", "Keep customer memory for", [
                "90 days",
                "6 months",
                "1 year",
                "Indefinitely",
              ])}
              {toggle(
                "autoSummarize",
                "Summarize conversations automatically",
                "Save a short summary when a conversation is resolved.",
              )}
              {toggle(
                "detectPatterns",
                "Detect recurring issues",
                "Flag problems reported by several customers.",
              )}
              {toggle(
                "storePreferences",
                "Remember customer preferences",
                "Keep contact and communication preferences for each customer.",
              )}
            </>
          )}

          {active === "notifications" && (
            <>
              <h2 className="text-sm font-semibold">Notifications</h2>
              {toggle(
                "emailAlerts",
                "Email alerts for new conversations",
                "Get an email when a customer starts a conversation.",
              )}
              {toggle(
                "followUpReminders",
                "Follow-up reminders",
                "Remind me about complaints that are still unresolved.",
              )}
              {toggle(
                "weeklyDigest",
                "Weekly memory digest",
                "A summary of new patterns and resolutions.",
              )}
              {select("digestDay", "Send the digest on", ["Monday", "Wednesday", "Friday"])}
            </>
          )}

          {active === "team" && (
            <>
              <h2 className="text-sm font-semibold">Team</h2>
              <ul className="divide-y divide-border">
                {settings.team.map((member, index) => (
                  <li key={member.email} className="flex flex-wrap items-center gap-3 py-3 first:pt-0">
                    <CustomerAvatar name={member.name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{member.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{member.email}</p>
                    </div>
                    <FilterSelect
                      label={`Role for ${member.name}`}
                      value={member.role}
                      onChange={(role) =>
                        setSettings((prev) => ({
                          ...prev,
                          team: prev.team.map((item, i) => (i === index ? { ...item, role } : item)),
                        }))
                      }
                      options={options(["Administrator", "Support Agent", "Viewer"])}
                      className="w-40"
                    />
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="flex justify-center pt-2">
            <Button type="button" onClick={handleSave} disabled={saving} className="w-full sm:w-56">
              {saving ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        </div>
      </Panel>
    </main>
  );
}
