/**
 * Central API service.
 *
 * Every function below is a placeholder that resolves with local mock data after a
 * short delay. To connect a FastAPI backend later, replace each body with a fetch
 * to the endpoint named in its comment; callers do not need to change.
 *
 * Nothing here talks to a real memory service or language model.
 */
import { mockIssueCategories, mockInsights, mockKpis, mockVolume } from "@/data/mockAnalytics";
import { mockArticles, type Article } from "@/data/mockArticles";
import { mockConversations, type Conversation, type Feedback } from "@/data/mockConversations";
import { mockCustomers, type Customer, type IssueStatus } from "@/data/mockCustomers";
import { getCustomerMemory as lookupMemory, type CustomerMemory } from "@/data/mockMemories";

export const API_BASE_URL = "/api/v1";

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** GET /customers */
export async function getCustomers(): Promise<Customer[]> {
  await delay(150);
  return mockCustomers;
}

/** POST /customers */
export async function createCustomer(customer: Customer): Promise<Customer> {
  await delay(300);
  return customer;
}

/** GET /conversations */
export async function getConversations(): Promise<Conversation[]> {
  await delay(150);
  return mockConversations;
}

/** GET /customers/{id}/memory */
export async function getCustomerMemory(customer: Customer): Promise<CustomerMemory> {
  await delay(150);
  return lookupMemory(customer);
}

export interface AgentReply {
  text: string;
  usedMemory: boolean;
}

/** Builds a canned reply from the sample memory. A real backend would call the agent here. */
export function buildSimulatedReply(memory: CustomerMemory, text: string): AgentReply {
  const lower = text.toLowerCase();
  const lastResolution = memory.successfulResolutions[0];
  const unresolved = memory.unresolvedIssues[0];
  const failed = memory.previousInteractions.find((i) => !i.resolved);
  const hasMemory = memory.previousInteractions.length > 0;

  if (!hasMemory) {
    return {
      usedMemory: false,
      text: "Thanks for reaching out. I don't have any earlier history for your account yet, so could you tell me when the problem started and what you have already tried?",
    };
  }
  if (/thank|thanks|great|works|fixed/.test(lower)) {
    return {
      usedMemory: true,
      text: "Glad to help. I've noted what worked this time so we can start from here if it ever comes back.",
    };
  }
  if (/bill|charge|invoice|refund|payment/.test(lower)) {
    return {
      usedMemory: true,
      text: lastResolution
        ? `I've checked your billing history. Last time we resolved it with: ${lastResolution.title.toLowerCase()} (${lastResolution.date}). I'll review this invoice the same way and send you the result.`
        : "I've checked your billing history and don't see an earlier billing case, so I'll review this invoice line by line and send you the result.",
    };
  }
  if (unresolved && failed) {
    return {
      usedMemory: true,
      text: `I remember this is still open: "${unresolved}". On ${failed.date} we ${failed.outcome.toLowerCase()}, which didn't fully fix it.${
        lastResolution ? ` Since "${lastResolution.title}" worked for you on ${lastResolution.date}, let's check that it is still in place before trying anything new.` : " Let's try the next step together."
      }`,
    };
  }
  return {
    usedMemory: true,
    text: lastResolution
      ? `Based on your history, "${lastResolution.title}" resolved a similar issue on ${lastResolution.date}. Let's confirm that fix is still applied, then I'll guide you through the next step.`
      : "I've reviewed your earlier conversations. Let's go through this step by step, starting from what we tried last time.",
  };
}

/** POST /conversations/{id}/messages */
export async function sendMessage(input: { customer: Customer; text: string }): Promise<AgentReply> {
  await delay(1400);
  return buildSimulatedReply(lookupMemory(input.customer), input.text);
}

/** PATCH /conversations/{id} */
export async function updateConversationStatus(conversationId: string, status: IssueStatus) {
  await delay(150);
  return { conversationId, status };
}

/** POST /conversations/{id}/feedback */
export async function submitFeedback(conversationId: string, feedback: Feedback) {
  await delay(150);
  return { conversationId, feedback };
}

/** GET /analytics/overview */
export async function getAnalytics() {
  await delay(150);
  return { kpis: mockKpis, volume: mockVolume, insights: mockInsights, categories: mockIssueCategories };
}

/** GET /articles */
export async function getArticles(): Promise<Article[]> {
  await delay(150);
  return mockArticles;
}

/** POST /articles */
export async function createArticle(article: Article): Promise<Article> {
  await delay(300);
  return article;
}

/** PUT /settings */
export async function saveSettings<T>(settings: T): Promise<T> {
  await delay(500);
  return settings;
}
