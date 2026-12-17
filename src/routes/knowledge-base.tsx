import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { FilterSelect } from "@/components/filter-select";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ARTICLE_CATEGORIES,
  mockArticles,
  type Article,
  type ArticleCategory,
} from "@/data/mockArticles";
import { readString } from "@/lib/search-params";
import { cn } from "@/lib/utils";
import { createArticle } from "@/services/api";

export const Route = createFileRoute("/knowledge-base")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { q?: string | undefined; category?: string | undefined } => ({
    q: readString(search, "q"),
    category: readString(search, "category"),
  }),
  head: () => ({
    meta: [
      { title: "Knowledge Base – RecallDesk" },
      { name: "description", content: "Searchable support articles and troubleshooting guides for the support team." },
      { property: "og:title", content: "Knowledge Base – RecallDesk" },
      { property: "og:description", content: "Searchable support articles and troubleshooting guides for the support team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KnowledgeBasePage,
});

const categoryStyles: Record<ArticleCategory, string> = {
  Connectivity: "bg-secondary text-secondary-foreground",
  Hardware: "bg-info-soft text-info-strong",
  Billing: "bg-warning-soft text-warning-strong",
  Account: "bg-success-soft text-success-strong",
  Insights: "bg-muted text-foreground/80",
};

function KnowledgeBasePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [articles, setArticles] = useState<Article[]>(mockArticles);
  const [reading, setReading] = useState<Article | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<{ title: string; summary: string; category: ArticleCategory }>({
    title: "",
    summary: "",
    category: "Connectivity",
  });

  const term = search.q ?? "";
  const category = search.category ?? "All";
  const matchesTerm = (article: Article) =>
    `${article.title} ${article.summary}`.toLowerCase().includes(term.toLowerCase());
  const visible = articles.filter(
    (article) => matchesTerm(article) && (category === "All" || article.category === category),
  );
  const countFor = (name: string) =>
    name === "All" ? articles.length : articles.filter((item) => item.category === name).length;

  const handleAdd = async (event: FormEvent) => {
    event.preventDefault();
    const title = form.title.trim();
    const summary = form.summary.trim();
    if (!title || !summary) return;
    setSaving(true);
    try {
      const saved = await createArticle({
        id: `kb-${Date.now()}`,
        title,
        summary,
        category: form.category,
        updated: "Updated just now",
        steps: [],
      });
      setArticles((list) => [saved, ...list]);
      setAddOpen(false);
      setForm({ title: "", summary: "", category: "Connectivity" });
      toast.success("Article added");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6">
      <PageHeader
        title="Knowledge Base"
        subtitle="Support articles, troubleshooting guides, and common resolutions."
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-48 flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={term}
            onChange={(event) =>
              void navigate({
                to: ".",
                search: (prev) => ({ ...prev, q: event.target.value || undefined }),
                replace: true,
              })
            }
            aria-label="Search articles"
            placeholder="Search articles…"
            className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm outline-hidden placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
          />
        </div>
        <Button type="button" className="ml-auto" onClick={() => setAddOpen(true)}>
          <Plus className="size-4" /> New Article
        </Button>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {["All", ...ARTICLE_CATEGORIES].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() =>
              void navigate({
                to: ".",
                search: (prev) => ({ ...prev, category: name === "All" ? undefined : name }),
                replace: true,
              })
            }
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              category === name
                ? "border-primary/30 bg-secondary text-secondary-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-muted",
            )}
          >
            {name} ({countFor(name)})
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <Panel className="p-12 text-center text-sm text-muted-foreground">
          No articles match your search.
        </Panel>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((article) => (
            <li key={article.id}>
              <button
                type="button"
                onClick={() => setReading(article)}
                className="h-full w-full rounded-xl border border-border bg-card p-5 text-left shadow-card transition-colors hover:border-primary/40"
              >
                <h2 className="text-sm font-semibold">{article.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{article.summary}</p>
                <span className="mt-4 flex flex-wrap items-center gap-3">
                  <span
                    className={cn(
                      "rounded-md px-2 py-0.5 text-xs font-medium",
                      categoryStyles[article.category],
                    )}
                  >
                    {article.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{article.updated}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={reading !== null} onOpenChange={(open) => !open && setReading(null)}>
        <DialogContent className="sm:max-w-lg">
          {reading && (
            <>
              <DialogHeader>
                <DialogTitle>{reading.title}</DialogTitle>
                <DialogDescription>
                  {reading.category} • {reading.updated}
                </DialogDescription>
              </DialogHeader>
              <p className="text-sm text-foreground/80">{reading.summary}</p>
              {reading.steps.length > 0 && (
                <ol className="list-decimal space-y-2 pl-5 text-sm">
                  {reading.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>New Article</DialogTitle>
            <DialogDescription>Add a guide for the support team.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="article-title">Title</Label>
              <Input
                id="article-title"
                required
                maxLength={120}
                value={form.title}
                onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="article-summary">Summary</Label>
              <Textarea
                id="article-summary"
                required
                maxLength={400}
                rows={3}
                value={form.summary}
                onChange={(event) => setForm((prev) => ({ ...prev, summary: event.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="article-category">Category</Label>
              <FilterSelect
                id="article-category"
                label="Category"
                value={form.category}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    category: ARTICLE_CATEGORIES.find((item) => item === value) ?? "Connectivity",
                  }))
                }
                options={ARTICLE_CATEGORIES.map((item) => ({ value: item, label: item }))}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Adding…" : "Add Article"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}
