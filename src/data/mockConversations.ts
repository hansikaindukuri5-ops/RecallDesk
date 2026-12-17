import type { IssueStatus } from "./mockCustomers";

export interface ChatMessage {
  id: string;
  sender: "customer" | "ai";
  text: string;
  time: string;
  usedMemory: boolean;
}

export type Feedback = "up" | "down" | null;

export interface Conversation {
  id: string;
  customerId: string;
  status: IssueStatus;
  updatedLabel: string;
  unread: boolean;
  feedback: Feedback;
  messages: ChatMessage[];
}

const c = (id: string, text: string, time: string): ChatMessage => ({
  id,
  sender: "customer",
  text,
  time,
  usedMemory: false,
});
const a = (id: string, text: string, time: string, usedMemory = true): ChatMessage => ({
  id,
  sender: "ai",
  text,
  time,
  usedMemory,
});

export const mockConversations: Conversation[] = [
  {
    id: "conv-1",
    customerId: "C1045",
    status: "Open",
    updatedLabel: "2m ago",
    unread: true,
    feedback: null,
    messages: [
      c("m1", "My internet keeps disconnecting every evening.", "10:24 AM"),
      a(
        "m2",
        "I remember your previous connectivity issue. Restarting the router did not resolve it. Let's check whether your previous router configuration changes are still in place.",
        "10:24 AM",
      ),
      c("m3", "Yes, it's the same issue. What should we do now?", "10:26 AM"),
    ],
  },
  {
    id: "conv-2",
    customerId: "C1089",
    status: "Resolved",
    updatedLabel: "8m ago",
    unread: false,
    feedback: "up",
    messages: [
      c("m1", "Still facing slow speed during peak hours.", "10:12 AM"),
      a(
        "m2",
        "Last time, moving your router to the 5 GHz band fixed the slowdown. It looks like the band may have switched back. Could you check that 5 GHz is still selected?",
        "10:13 AM",
      ),
      c("m3", "It had switched back. Speed is fine again now, thanks!", "10:18 AM"),
    ],
  },
  {
    id: "conv-3",
    customerId: "C1102",
    status: "Pending",
    updatedLabel: "14m ago",
    unread: false,
    feedback: null,
    messages: [
      c("m1", "Can you help with my router configuration? Port forwarding keeps resetting.", "10:05 AM"),
      a(
        "m2",
        "I can see we reset port forwarding on Feb 11 and were waiting on your test. Since your firmware was updated in January, let's save the rule and export a backup before rebooting.",
        "10:06 AM",
      ),
      c("m3", "Okay, I'll try that tonight and let you know.", "10:12 AM"),
    ],
  },
  {
    id: "conv-4",
    customerId: "C1120",
    status: "Resolved",
    updatedLabel: "26m ago",
    unread: false,
    feedback: null,
    messages: [
      c("m1", "Billing issue on my account. I think I was charged twice again.", "9:52 AM"),
      a(
        "m2",
        "I remember the duplicate charge we refunded on Feb 9. I've checked this month's invoice: there is one charge only, and the second line is the refund credit. I've emailed you the PDF receipt as you prefer.",
        "9:53 AM",
      ),
      c("m3", "Got it, that makes sense. Thank you.", "10:00 AM"),
    ],
  },
  {
    id: "conv-5",
    customerId: "C1156",
    status: "Open",
    updatedLabel: "32m ago",
    unread: false,
    feedback: null,
    messages: [
      c("m1", "The connection drops in the evening.", "9:48 AM"),
      a(
        "m2",
        "I see this matches the drops you reported on Feb 8, between 7 and 10 pm. Your modem signal was recalibrated in January, so I've scheduled a line test for this evening and will text you the result.",
        "9:49 AM",
      ),
    ],
  },
];
