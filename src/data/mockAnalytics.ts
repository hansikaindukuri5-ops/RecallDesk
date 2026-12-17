import type { IssueStatus } from "./mockCustomers";

export const mockKpis = [
  { key: "conversations", label: "Total Conversations", value: "248", delta: "+12%", note: "vs last 7 days" },
  { key: "remembered", label: "Customers Remembered", value: "186", delta: "+18%", note: "" },
  { key: "recurring", label: "Recurring Issues Identified", value: "32", delta: "+33%", note: "" },
  { key: "resolutions", label: "Successful Resolutions", value: "91%", delta: "+6%", note: "" },
] as const;

export type VolumeRange = "7d" | "30d";

export const mockVolume: Record<VolumeRange, { label: string; incoming: number; resolved: number }[]> = {
  "7d": [
    { label: "Mon", incoming: 150, resolved: 128 },
    { label: "Tue", incoming: 212, resolved: 186 },
    { label: "Wed", incoming: 205, resolved: 192 },
    { label: "Thu", incoming: 338, resolved: 301 },
    { label: "Fri", incoming: 326, resolved: 308 },
    { label: "Sat", incoming: 184, resolved: 171 },
    { label: "Sun", incoming: 198, resolved: 180 },
  ],
  "30d": [
    { label: "Week 1", incoming: 1180, resolved: 1012 },
    { label: "Week 2", incoming: 1342, resolved: 1190 },
    { label: "Week 3", incoming: 1265, resolved: 1158 },
    { label: "Week 4", incoming: 1613, resolved: 1466 },
  ],
};

export const mockInsights = [
  { tone: "primary", text: "12 customers reported recurring connectivity problems." },
  { tone: "success", text: "Router configuration changes resolved 8 similar cases." },
  { tone: "warning", text: "5 complaints are awaiting follow-up." },
] as const;

export interface RecentConversation {
  customerId: string;
  name: string;
  issue: string;
  lastInteraction: string;
  status: IssueStatus;
  memoryAvailable: boolean;
}

export const mockRecentConversations: RecentConversation[] = [
  { customerId: "C1045", name: "Alex Morgan", issue: "Internet keeps disconnecting", lastInteraction: "2 min ago", status: "Open", memoryAvailable: true },
  { customerId: "C1089", name: "Riya Kapoor", issue: "Slow network speed", lastInteraction: "8 min ago", status: "Resolved", memoryAvailable: true },
  { customerId: "C1102", name: "Daniel Park", issue: "Router configuration issue", lastInteraction: "14 min ago", status: "Pending", memoryAvailable: true },
  { customerId: "C1120", name: "Emma Wilson", issue: "Billing issue on account", lastInteraction: "26 min ago", status: "Resolved", memoryAvailable: true },
  { customerId: "C1156", name: "Arjun Mehta", issue: "Evening connection drops", lastInteraction: "32 min ago", status: "Open", memoryAvailable: true },
];

export const mockIssueCategories = [
  { name: "Connectivity", value: 42, color: "var(--chart-1)" },
  { name: "Hardware", value: 24, color: "var(--chart-2)" },
  { name: "Billing", value: 18, color: "var(--chart-3)" },
  { name: "Account", value: 10, color: "var(--chart-4)" },
  { name: "Others", value: 6, color: "var(--chart-5)" },
];

export const mockNotifications = [
  { title: "5 complaints are awaiting follow-up", time: "10 min ago" },
  { title: "New recurring pattern: evening disconnections", time: "1 hr ago" },
  { title: "Daniel Park replied to his router case", time: "2 hr ago" },
];
