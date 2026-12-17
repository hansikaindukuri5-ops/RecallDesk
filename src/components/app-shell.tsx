import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Brain,
  LayoutDashboard,
  Menu,
  MessageSquare,
  MessagesSquare,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/conversations", label: "Conversations", icon: MessageSquare },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/memory-insights", label: "Memory Insights", icon: Brain },
  { to: "/knowledge-base", label: "Knowledge Base", icon: BookOpen },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

function Brand() {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <MessagesSquare className="size-4" />
      </span>
      <div className="min-w-0 leading-tight">
        <p className="text-sm font-semibold text-foreground">RecallDesk</p>
        <p className="truncate text-[10px] text-muted-foreground">Support that remembers.</p>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-card px-4 lg:hidden">
        <Brand />
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-foreground"
        >
          {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {menuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-30 bg-foreground/20 lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-44 flex-col border-r border-sidebar-border bg-sidebar transition-transform lg:translate-x-0",
          menuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="px-4 pb-4 pt-5">
          <Brand />
        </div>
        <nav aria-label="Main" className="flex-1 space-y-1 px-2">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors"
              activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground" }}
              inactiveProps={{ className: "text-foreground/75 hover:bg-muted hover:text-foreground" }}
            >
              <item.icon className="size-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 border-t border-sidebar-border px-3 py-3">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
            SJ
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-xs font-semibold text-foreground">Sarah Johnson</p>
            <p className="truncate text-[10px] text-muted-foreground">Support Administrator</p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-44">{children}</div>
    </div>
  );
}
