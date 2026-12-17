import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  Brain,
  Loader2,
  Search,
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { CustomerAvatar } from "@/components/customer-avatar";
import { CustomerMemorySections } from "@/components/customer-memory";
import { CustomerProfileSheet } from "@/components/customer-profile-sheet";
import { FilterSelect } from "@/components/filter-select";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/panel";
import { Chip } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  mockConversations,
  type ChatMessage,
  type Conversation,
  type Feedback,
} from "@/data/mockConversations";
import { ISSUE_STATUSES, mockCustomers, type IssueStatus } from "@/data/mockCustomers";
import { getCustomerMemory } from "@/data/mockMemories";
import { readString } from "@/lib/search-params";
import { cn } from "@/lib/utils";
import { sendMessage, submitFeedback, updateConversationStatus } from "@/services/api";

export const Route = createFileRoute("/conversations")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { c?: string | undefined; status?: string | undefined; q?: string | undefined } => ({
    c: readString(search, "c"),
    status: readString(search, "status"),
    q: readString(search, "q"),
  }),
  head: () => ({
    meta: [
      { title: "Conversations – RecallDesk" },
      {
        name: "description",
        content: "Respond to customer conversations with each customer's history beside the chat.",
      },
      { property: "og:title", content: "Conversations – RecallDesk" },
      {
        property: "og:description",
        content: "Respond to customer conversations with each customer's history beside the chat.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConversationsPage,
});

const statusDot: Record<IssueStatus, string> = {
  Open: "bg-primary",
  Pending: "bg-warning",
  Resolved: "bg-success",
};

const isStatus = (value: string | undefined): value is IssueStatus =>
  ISSUE_STATUSES.some((status) => status === value);

const formatTime = (date: Date) =>
  date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

function ConversationsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [draft, setDraft] = useState("");
  const [typingIds, setTypingIds] = useState<string[]>([]);
  const [mobileView, setMobileView] = useState<"list" | "chat" | "memory">("list");
  const [profileOpen, setProfileOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filter = isStatus(search.status) ? search.status : "All";
  const term = search.q ?? "";
  const selected = conversations.find((item) => item.customerId === search.c) ?? conversations[0];
  const selectedId = selected?.id;
  const messageCount = selected?.messages.length ?? 0;
  const isTyping = selectedId !== undefined && typingIds.includes(selectedId);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [selectedId, messageCount, isTyping]);

  if (!selected) return null;
  const customer = mockCustomers.find((item) => item.id === selected.customerId);
  if (!customer) return null;
  const memory = getCustomerMemory(customer);

  const nameOf = (id: string) => mockCustomers.find((item) => item.id === id)?.name ?? id;
  const visible = conversations.filter((item) => {
    if (filter !== "All" && item.status !== filter) return false;
    const last = item.messages.at(-1)?.text ?? "";
    const haystack = `${nameOf(item.customerId)} ${last}`.toLowerCase();
    return haystack.includes(term.toLowerCase());
  });
  const countFor = (status: IssueStatus | "All") =>
    status === "All"
      ? conversations.length
      : conversations.filter((item) => item.status === status).length;

  const patch = (id: string, change: (item: Conversation) => Conversation) =>
    setConversations((list) => list.map((item) => (item.id === id ? change(item) : item)));

  const appendMessage = (id: string, message: ChatMessage) =>
    patch(id, (item) => ({
      ...item,
      updatedLabel: "Just now",
      messages: [...item.messages, message],
    }));

  const selectConversation = (item: Conversation) => {
    patch(item.id, (current) => ({ ...current, unread: false }));
    setMobileView("chat");
    void navigate({ to: ".", search: (prev) => ({ ...prev, c: item.customerId }), replace: true });
  };

  const handleSend = async (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || isTyping) return;
    const id = selected.id;
    appendMessage(id, {
      id: `m-${Date.now()}`,
      sender: "customer",
      text,
      time: formatTime(new Date()),
      usedMemory: false,
    });
    setDraft("");
    setTypingIds((ids) => [...ids, id]);
    try {
      const reply = await sendMessage({ customer, text });
      appendMessage(id, {
        id: `m-${Date.now()}-ai`,
        sender: "ai",
        text: reply.text,
        time: formatTime(new Date()),
        usedMemory: reply.usedMemory,
      });
    } finally {
      setTypingIds((ids) => ids.filter((item) => item !== id));
    }
  };

  const handleStatus = (value: string) => {
    if (!isStatus(value)) return;
    patch(selected.id, (item) => ({ ...item, status: value }));
    void updateConversationStatus(selected.id, value);
  };

  const handleFeedback = (value: Exclude<Feedback, null>) => {
    const next: Feedback = selected.feedback === value ? null : value;
    patch(selected.id, (item) => ({ ...item, feedback: next }));
    void submitFeedback(selected.id, next);
  };

  return (
    <main className="mx-auto flex h-[calc(100dvh-3.5rem)] max-w-[1400px] flex-col gap-4 p-4 sm:p-6 lg:h-dvh">
      <PageHeader
        title="Conversations"
        subtitle="Manage and respond to customer conversations with memory-powered support."
      />

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[230px_minmax(0,1fr)_250px]">
        {/* Left: conversation list */}
        <Panel
          className={cn(
            "min-h-0 flex-col overflow-hidden lg:flex",
            mobileView === "list" ? "flex" : "hidden",
          )}
        >
          <div className="space-y-3 border-b border-border p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={term}
                onChange={(event) =>
                  void navigate({
                    to: ".",
                    search: (prev) => ({ ...prev, q: event.target.value || undefined }),
                    replace: true,
                  })
                }
                aria-label="Search conversations"
                placeholder="Search conversations…"
                className="h-9 w-full rounded-lg border border-border bg-background pl-8 pr-3 text-sm outline-hidden placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
              />
            </div>
            <div className="grid grid-cols-4 gap-1" role="group" aria-label="Filter by status">
              {(["All", ...ISSUE_STATUSES] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={filter === status}
                  onClick={() =>
                    void navigate({
                      to: ".",
                      search: (prev) => ({
                        ...prev,
                        status: status === "All" ? undefined : status,
                      }),
                      replace: true,
                    })
                  }
                  className={cn(
                    "rounded-md px-1 py-1 text-center text-[11px] font-medium leading-tight transition-colors",
                    filter === status
                      ? "bg-secondary text-secondary-foreground"
                      : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  {status}
                  <span className="block text-[10px] font-normal">({countFor(status)})</span>
                </button>
              ))}
            </div>
          </div>
          <ul className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2">
            {visible.length === 0 && (
              <li className="px-3 py-8 text-center text-sm text-muted-foreground">
                No conversations match.
              </li>
            )}
            {visible.map((item) => {
              const name = nameOf(item.customerId);
              const active = item.id === selected.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => selectConversation(item)}
                    aria-current={active}
                    className={cn(
                      "flex w-full items-start gap-2.5 rounded-lg p-2.5 text-left transition-colors",
                      active ? "bg-secondary" : "hover:bg-muted",
                    )}
                  >
                    <CustomerAvatar name={name} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-[13px] font-semibold">{name}</span>
                        <span className="shrink-0 text-[10px] text-muted-foreground">
                          {item.updatedLabel}
                        </span>
                      </span>
                      <span className="mt-0.5 flex items-center gap-2">
                        <span
                          className={cn(
                            "min-w-0 flex-1 truncate text-xs",
                            item.unread ? "font-medium text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {item.messages.at(-1)?.text}
                        </span>
                        <span
                          title={item.status}
                          className={cn("size-2 shrink-0 rounded-full", statusDot[item.status])}
                        />
                      </span>
                      <span className="sr-only">Status: {item.status}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>

        {/* Center: chat */}
        <Panel
          className={cn(
            "min-h-0 flex-col overflow-hidden lg:flex",
            mobileView === "chat" ? "flex" : "hidden",
          )}
        >
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <button
              type="button"
              aria-label="Back to conversations"
              onClick={() => setMobileView("list")}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border lg:hidden"
            >
              <ArrowLeft className="size-4" />
            </button>
            <CustomerAvatar name={customer.name} />
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-sm font-semibold">{customer.name}</h2>
              <p className="text-xs text-muted-foreground">Customer ID: {customer.id}</p>
            </div>
            <Chip className="hidden sm:inline-flex">{customer.accountType}</Chip>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileView("memory")}
            >
              <Brain className="size-4" /> Memory
            </Button>
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {selected.messages.map((message) =>
              message.sender === "customer" ? (
                <div key={message.id} className="flex items-end gap-2">
                  <CustomerAvatar name={customer.name} size="sm" />
                  <div className="max-w-[80%]">
                    <p className="rounded-2xl rounded-bl-md bg-muted px-3.5 py-2.5 text-sm leading-relaxed">
                      {message.text}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{message.time}</p>
                  </div>
                </div>
              ) : (
                <div key={message.id} className="flex justify-end">
                  <div className="max-w-[80%]">
                    <div className="rounded-2xl rounded-br-md bg-secondary px-3.5 py-2.5">
                      {message.usedMemory && (
                        <p className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold text-primary">
                          <Sparkles className="size-3" /> Used customer memory
                        </p>
                      )}
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                    <p className="mt-1 text-right text-[11px] text-muted-foreground">
                      RecallDesk AI • {message.time}
                    </p>
                  </div>
                </div>
              ),
            )}
            {isTyping && (
              <div className="flex justify-end" role="status">
                <p className="flex items-center gap-2 rounded-2xl rounded-br-md bg-secondary px-3.5 py-2.5 text-xs font-medium text-primary">
                  <Loader2 className="size-3.5 animate-spin" /> Recalling customer memory…
                </p>
              </div>
            )}
          </div>

          <div className="space-y-3 border-t border-border px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <label htmlFor="resolution-status" className="text-xs font-medium">
                  Resolution Status:
                </label>
                <FilterSelect
                  id="resolution-status"
                  label="Resolution status"
                  value={selected.status}
                  onChange={handleStatus}
                  options={ISSUE_STATUSES.map((status) => ({ value: status, label: status }))}
                  className="h-8 w-28 text-xs"
                />
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Helpful response"
                  aria-pressed={selected.feedback === "up"}
                  onClick={() => handleFeedback("up")}
                  className={cn(
                    "inline-flex size-8 items-center justify-center rounded-lg transition-colors",
                    selected.feedback === "up"
                      ? "bg-success-soft text-success-strong"
                      : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  <ThumbsUp className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label="Unhelpful response"
                  aria-pressed={selected.feedback === "down"}
                  onClick={() => handleFeedback("down")}
                  className={cn(
                    "inline-flex size-8 items-center justify-center rounded-lg transition-colors",
                    selected.feedback === "down"
                      ? "bg-destructive-soft text-destructive-strong"
                      : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  <ThumbsDown className="size-4" />
                </button>
              </div>
            </div>
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                aria-label="Message"
                placeholder="Type a customer message to simulate a reply…"
                className="h-10 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm outline-hidden placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
              />
              <Button
                type="submit"
                size="icon"
                aria-label="Send message"
                disabled={!draft.trim() || isTyping}
                className="size-10 shrink-0"
              >
                <Send className="size-4" />
              </Button>
            </form>
          </div>
        </Panel>

        {/* Right: customer memory */}
        <Panel
          className={cn(
            "min-h-0 flex-col overflow-hidden lg:flex",
            mobileView === "memory" ? "flex" : "hidden",
          )}
        >
          <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
            <button
              type="button"
              aria-label="Back to chat"
              onClick={() => setMobileView("chat")}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border lg:hidden"
            >
              <ArrowLeft className="size-4" />
            </button>
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <Brain className="size-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-semibold">Customer Memory</h2>
              <p className="truncate text-[11px] text-muted-foreground">
                Persistent context from past interactions
              </p>
            </div>
          </div>
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
            <div>
              <h3 className="text-[13px] font-semibold">Customer Profile</h3>
              <div className="mt-2 flex items-start gap-2.5">
                <CustomerAvatar name={customer.name} />
                <div className="min-w-0 text-xs">
                  <p className="font-medium text-foreground">{customer.name}</p>
                  <p className="truncate text-muted-foreground">
                    {customer.id} • {customer.email}
                  </p>
                  <p className="text-muted-foreground">
                    {customer.accountType} • Customer since {customer.since}
                  </p>
                </div>
              </div>
            </div>
            <CustomerMemorySections memory={memory} />
          </div>
          <div className="border-t border-border p-3">
            <Button
              type="button"
              variant="outline"
              className="w-full border-primary/30 text-primary hover:bg-secondary hover:text-primary"
              onClick={() => setProfileOpen(true)}
            >
              View Full Memory
            </Button>
          </div>
        </Panel>
      </div>

      <CustomerProfileSheet
        customer={profileOpen ? customer : null}
        onClose={() => setProfileOpen(false)}
      />
    </main>
  );
}
