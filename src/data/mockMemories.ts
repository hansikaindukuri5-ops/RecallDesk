import type { Customer } from "./mockCustomers";

/**
 * Sample memory records used to demonstrate the interface.
 * This is static demo data: it is NOT produced by a live memory service.
 */
export interface MemoryInteraction {
  date: string;
  title: string;
  outcome: string;
  resolved: boolean;
}

export interface CustomerMemory {
  customerId: string;
  previousInteractions: MemoryInteraction[];
  preferences: string[];
  previousIssues: string[];
  successfulResolutions: { title: string; date: string }[];
  unresolvedIssues: string[];
}

const memories: Record<string, CustomerMemory> = {
  C1045: {
    customerId: "C1045",
    previousInteractions: [
      { date: "Feb 10, 2024", title: "Internet disconnection", outcome: "Tried router restart", resolved: false },
      { date: "Feb 5, 2024", title: "Slow network speed", outcome: "Configuration change", resolved: true },
      { date: "Jan 18, 2024", title: "Wi-Fi setup help", outcome: "Guided setup completed", resolved: true },
    ],
    preferences: ["Email communication", "Evening support", "Step-by-step guidance"],
    previousIssues: ["Evening internet disconnections", "Slow network speed", "Wi-Fi setup"],
    successfulResolutions: [{ title: "Router configuration adjustment", date: "Feb 5, 2024" }],
    unresolvedIssues: ["Internet disconnects every evening"],
  },
  C1089: {
    customerId: "C1089",
    previousInteractions: [
      { date: "Feb 12, 2024", title: "Slow speed at peak hours", outcome: "Moved router to 5 GHz band", resolved: true },
      { date: "Jan 29, 2024", title: "Plan upgrade question", outcome: "Shared plan comparison", resolved: true },
    ],
    preferences: ["Chat support", "Short answers", "Weekday mornings"],
    previousIssues: ["Slow speed during peak hours", "Plan upgrade enquiry"],
    successfulResolutions: [{ title: "Switched to 5 GHz band", date: "Feb 12, 2024" }],
    unresolvedIssues: [],
  },
  C1102: {
    customerId: "C1102",
    previousInteractions: [
      { date: "Feb 11, 2024", title: "Router configuration issue", outcome: "Port forwarding reset, awaiting test", resolved: false },
      { date: "Jan 22, 2024", title: "Router firmware update", outcome: "Firmware updated remotely", resolved: true },
      { date: "Dec 14, 2023", title: "Replacement router request", outcome: "New router shipped", resolved: true },
    ],
    preferences: ["Phone call-backs", "Technical detail", "Afternoon support"],
    previousIssues: ["Router configuration", "Outdated firmware", "Faulty router"],
    successfulResolutions: [
      { title: "Remote firmware update", date: "Jan 22, 2024" },
      { title: "Router replacement", date: "Dec 14, 2023" },
    ],
    unresolvedIssues: ["Port forwarding not saving after reboot"],
  },
  C1120: {
    customerId: "C1120",
    previousInteractions: [
      { date: "Feb 9, 2024", title: "Duplicate billing charge", outcome: "Refund issued", resolved: true },
      { date: "Jan 8, 2024", title: "Invoice copy request", outcome: "Invoice emailed", resolved: true },
    ],
    preferences: ["Email communication", "Receipts as PDF"],
    previousIssues: ["Duplicate charge", "Missing invoice"],
    successfulResolutions: [{ title: "Refund for duplicate charge", date: "Feb 9, 2024" }],
    unresolvedIssues: [],
  },
  C1156: {
    customerId: "C1156",
    previousInteractions: [
      { date: "Feb 8, 2024", title: "Evening connection drops", outcome: "Line test scheduled", resolved: false },
      { date: "Jan 30, 2024", title: "Modem signal check", outcome: "Signal within range", resolved: true },
    ],
    preferences: ["SMS updates", "Evening support", "Hindi or English"],
    previousIssues: ["Evening connection drops", "Weak modem signal"],
    successfulResolutions: [{ title: "Modem signal recalibration", date: "Jan 30, 2024" }],
    unresolvedIssues: ["Connection drops between 7 and 10 pm"],
  },
};

const genericIssues = [
  { title: "Intermittent connectivity", outcome: "Channel changed on router" },
  { title: "Billing question", outcome: "Charges explained" },
  { title: "Account access problem", outcome: "Password reset link sent" },
];

/** Returns the stored sample memory for a customer, or a small generated one. */
export function getCustomerMemory(customer: Customer): CustomerMemory {
  const stored = memories[customer.id];
  if (stored) return stored;
  if (customer.interactions === 0) {
    return {
      customerId: customer.id,
      previousInteractions: [],
      preferences: [],
      previousIssues: [],
      successfulResolutions: [],
      unresolvedIssues: [],
    };
  }
  const seed = Number(customer.id.replace(/\D/g, "")) || 0;
  const first = genericIssues[seed % genericIssues.length] ?? { title: "General enquiry", outcome: "Answered" };
  const second = genericIssues[(seed + 1) % genericIssues.length] ?? first;
  const open = customer.status !== "Resolved";
  return {
    customerId: customer.id,
    previousInteractions: [
      { date: "Feb 6, 2024", title: first.title, outcome: open ? "Awaiting follow-up" : first.outcome, resolved: !open },
      { date: "Jan 15, 2024", title: second.title, outcome: second.outcome, resolved: true },
    ],
    preferences: seed % 2 === 0 ? ["Email communication", "Morning support"] : ["Chat support", "Short answers"],
    previousIssues: [first.title, second.title],
    successfulResolutions: [{ title: second.outcome, date: "Jan 15, 2024" }],
    unresolvedIssues: open ? [first.title] : [],
  };
}

export const mockMemoryStats = [
  { key: "memories", label: "Total Memories", value: "2,846" },
  { key: "profiles", label: "Customer Profiles", value: "186" },
  { key: "patterns", label: "Recurring Patterns", value: "32" },
  { key: "resolutions", label: "Successful Resolutions", value: "318" },
] as const;

export const mockLearningTimeline = [
  { title: "Interaction 1", detail: "Customer reported internet disconnection.", date: "Jan 5" },
  { title: "Interaction 2", detail: "Previous complaint recalled and context used.", date: "Jan 7" },
  { title: "Interaction 3", detail: "Router restart attempted (unsuccessful).", date: "Jan 10" },
  { title: "Interaction 4", detail: "Configuration adjustment applied (successful).", date: "Jan 12" },
  { title: "Interaction 5", detail: "Agent recalled the solution for a new, similar issue.", date: "Jan 15" },
];

export const mockRecurringIssues = [
  { issue: "Evening internet disconnections", customers: 12, category: "Connectivity", share: 100 },
  { issue: "Slow speed during peak hours", customers: 9, category: "Connectivity", share: 75 },
  { issue: "Router configuration resets", customers: 6, category: "Hardware", share: 50 },
  { issue: "Duplicate billing charges", customers: 3, category: "Billing", share: 25 },
  { issue: "Locked account after password reset", customers: 2, category: "Account", share: 17 },
];

export const mockResolutionPatterns = [
  { pattern: "Router configuration adjustment", appliesTo: "Evening disconnections", cases: 8, successRate: 92 },
  { pattern: "Switch to 5 GHz band", appliesTo: "Peak-hour slow speed", cases: 14, successRate: 86 },
  { pattern: "Remote firmware update", appliesTo: "Router configuration resets", cases: 11, successRate: 81 },
  { pattern: "Refund and invoice correction", appliesTo: "Duplicate billing charges", cases: 6, successRate: 100 },
];

export const mockComparison = {
  without: ["Generic responses", "Repeated questions", "No historical context"],
  with: [
    "Personalized responses",
    "Remembered complaints",
    "Historical solutions",
    "Context-aware recommendations",
  ],
};
