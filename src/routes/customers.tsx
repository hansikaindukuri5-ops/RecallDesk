import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { CustomerAvatar } from "@/components/customer-avatar";
import { CustomerProfileSheet } from "@/components/customer-profile-sheet";
import { FilterSelect } from "@/components/filter-select";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { Chip, StatusBadge } from "@/components/status-badge";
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
import {
  ACCOUNT_TYPES,
  ISSUE_STATUSES,
  mockCustomers,
  type AccountType,
  type Customer,
} from "@/data/mockCustomers";
import { readNumber, readString } from "@/lib/search-params";
import { cn } from "@/lib/utils";
import { createCustomer } from "@/services/api";

export const Route = createFileRoute("/customers")({
  validateSearch: (
    search: Record<string, unknown>,
  ): {
    q?: string | undefined;
    type?: string | undefined;
    status?: string | undefined;
    page?: number | undefined;
  } => ({
    q: readString(search, "q"),
    type: readString(search, "type"),
    status: readString(search, "status"),
    page: readNumber(search, "page"),
  }),
  head: () => ({
    meta: [
      { title: "Customers – RecallDesk" },
      { name: "description", content: "Search customers, filter by account type and issue status, and open each customer's history." },
      { property: "og:title", content: "Customers – RecallDesk" },
      { property: "og:description", content: "Search customers, filter by account type and issue status, and open each customer's history." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CustomersPage,
});

const PAGE_SIZE = 8;

function CustomersPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [profile, setProfile] = useState<Customer | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<{ name: string; email: string; accountType: AccountType }>({
    name: "",
    email: "",
    accountType: "Standard",
  });

  const term = search.q ?? "";
  const type = search.type ?? "all";
  const status = search.status ?? "all";

  const filtered = customers.filter((customer) => {
    if (type !== "all" && customer.accountType !== type) return false;
    if (status !== "all" && customer.status !== status) return false;
    const haystack = `${customer.name} ${customer.id} ${customer.email}`.toLowerCase();
    return haystack.includes(term.toLowerCase());
  });
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(search.page ?? 1, pageCount);
  const start = (page - 1) * PAGE_SIZE;
  const rows = filtered.slice(start, start + PAGE_SIZE);

  const setFilter = (key: "q" | "type" | "status", value: string) =>
    void navigate({
      to: ".",
      search: (prev) => ({
        ...prev,
        [key]: value === "" || value === "all" ? undefined : value,
        page: undefined,
      }),
      replace: true,
    });
  const goToPage = (next: number) =>
    void navigate({ to: ".", search: (prev) => ({ ...prev, page: next === 1 ? undefined : next }) });

  const handleAdd = async (event: FormEvent) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !email) return;
    const highest = Math.max(...customers.map((item) => Number(item.id.slice(1)) || 0));
    const customer: Customer = {
      id: `C${highest + 7}`,
      name,
      email,
      accountType: form.accountType,
      since: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      interactions: 0,
      issues: 0,
      status: "Resolved",
    };
    setSaving(true);
    try {
      const saved = await createCustomer(customer);
      setCustomers((list) => [saved, ...list]);
      setAddOpen(false);
      setForm({ name: "", email: "", accountType: "Standard" });
      toast.success(`${saved.name} added`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6">
      <PageHeader title="Customers" subtitle="Manage customer profiles and their support history." />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-48 flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={term}
            onChange={(event) => setFilter("q", event.target.value)}
            aria-label="Search customers"
            placeholder="Search customers…"
            className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm outline-hidden placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
          />
        </div>
        <FilterSelect
          label="Account type"
          value={type}
          onChange={(value) => setFilter("type", value)}
          options={[
            { value: "all", label: "Account Type: All" },
            ...ACCOUNT_TYPES.map((item) => ({ value: item, label: item })),
          ]}
          className="w-44"
        />
        <FilterSelect
          label="Issue status"
          value={status}
          onChange={(value) => setFilter("status", value)}
          options={[
            { value: "all", label: "Issue Status: All" },
            ...ISSUE_STATUSES.map((item) => ({ value: item, label: item })),
          ]}
          className="w-44"
        />
        <Button type="button" className="ml-auto" onClick={() => setAddOpen(true)}>
          <Plus className="size-4" /> Add Customer
        </Button>
      </div>

      <Panel className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/60 text-xs text-muted-foreground">
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Customer ID</th>
                <th className="px-4 py-3 font-medium">Account Type</th>
                <th className="px-4 py-3 font-medium">Interactions</th>
                <th className="px-4 py-3 font-medium">Issues</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                    No customers match these filters.
                  </td>
                </tr>
              )}
              {rows.map((customer) => (
                <tr
                  key={customer.id}
                  onClick={() => setProfile(customer)}
                  className="cursor-pointer transition-colors hover:bg-muted/50"
                >
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="flex items-center gap-2.5 text-left font-medium hover:text-primary"
                      aria-label={`Open profile for ${customer.name}`}
                    >
                      <CustomerAvatar name={customer.name} size="sm" />
                      {customer.name}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-foreground/80">{customer.id}</td>
                  <td className="px-4 py-3">
                    <Chip>{customer.accountType}</Chip>
                  </td>
                  <td className="px-4 py-3 text-foreground/80">{customer.interactions}</td>
                  <td className="px-4 py-3 text-foreground/80">{customer.issues}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={customer.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3">
          <p className="text-xs text-muted-foreground">
            {filtered.length === 0
              ? "Showing 0 customers"
              : `Showing ${start + 1}–${start + rows.length} of ${filtered.length} customers`}
          </p>
          <nav aria-label="Pagination" className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => goToPage(page - 1)}
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted disabled:opacity-40"
            >
              <ChevronLeft className="size-4" />
            </button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
              <button
                key={number}
                type="button"
                aria-label={`Page ${number}`}
                aria-current={number === page ? "page" : undefined}
                onClick={() => goToPage(number)}
                className={cn(
                  "inline-flex size-8 items-center justify-center rounded-md text-xs font-medium",
                  number === page
                    ? "border border-primary/40 bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                {number}
              </button>
            ))}
            <button
              type="button"
              aria-label="Next page"
              disabled={page === pageCount}
              onClick={() => goToPage(page + 1)}
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted disabled:opacity-40"
            >
              <ChevronRight className="size-4" />
            </button>
          </nav>
        </div>
      </Panel>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Customer</DialogTitle>
            <DialogDescription>Create a new customer profile.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="customer-name">Full name</Label>
              <Input
                id="customer-name"
                required
                maxLength={80}
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="customer-email">Email</Label>
              <Input
                id="customer-email"
                type="email"
                required
                maxLength={120}
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="customer-type">Account type</Label>
              <FilterSelect
                id="customer-type"
                label="Account type"
                value={form.accountType}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    accountType: ACCOUNT_TYPES.find((item) => item === value) ?? "Standard",
                  }))
                }
                options={ACCOUNT_TYPES.map((item) => ({ value: item, label: item }))}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Adding…" : "Add Customer"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <CustomerProfileSheet customer={profile} onClose={() => setProfile(null)} />
    </main>
  );
}
