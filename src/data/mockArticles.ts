export const ARTICLE_CATEGORIES = ["Connectivity", "Hardware", "Billing", "Account", "Insights"] as const;
export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export interface Article {
  id: string;
  title: string;
  summary: string;
  category: ArticleCategory;
  updated: string;
  steps: string[];
}

export const mockArticles: Article[] = [
  {
    id: "kb-1",
    title: "How to fix internet disconnection issues",
    summary: "Step-by-step guide to troubleshoot frequent disconnections.",
    category: "Connectivity",
    updated: "Updated 3 days ago",
    steps: [
      "Confirm when the drops happen and whether every device is affected.",
      "Check the router's signal and line statistics for errors.",
      "Restart the router, then verify the saved configuration is still applied.",
      "If drops continue in the evening, change the Wi-Fi channel and schedule a line test.",
    ],
  },
  {
    id: "kb-2",
    title: "Router configuration best practices",
    summary: "Recommended settings for a stable connection.",
    category: "Hardware",
    updated: "Updated 5 days ago",
    steps: [
      "Keep firmware up to date before changing any setting.",
      "Use the 5 GHz band for nearby devices and 2.4 GHz for range.",
      "Save and export the configuration after each change.",
      "Avoid overlapping channels with neighbouring networks.",
    ],
  },
  {
    id: "kb-3",
    title: "Billing and payment troubleshooting",
    summary: "Common billing issues and how to resolve them.",
    category: "Billing",
    updated: "Updated 1 week ago",
    steps: [
      "Compare the invoice lines with the customer's plan and add-ons.",
      "Look for refund credits that can look like a second charge.",
      "Issue a refund for confirmed duplicates and send a corrected invoice.",
    ],
  },
  {
    id: "kb-4",
    title: "Account access recovery",
    summary: "Help customers regain access after a lockout or lost password.",
    category: "Account",
    updated: "Updated 1 week ago",
    steps: [
      "Verify identity with two account details.",
      "Send a password reset link to the registered email.",
      "Unlock the account if it was locked after repeated attempts.",
    ],
  },
  {
    id: "kb-5",
    title: "Recurring customer complaints",
    summary: "The complaints that come back most often and what has worked before.",
    category: "Insights",
    updated: "Updated 2 days ago",
    steps: [
      "Evening disconnections: check saved router configuration first.",
      "Peak-hour slow speed: confirm the 5 GHz band is still selected.",
      "Duplicate charges: check for refund credits before escalating.",
    ],
  },
  {
    id: "kb-6",
    title: "Improving Wi-Fi speed at peak hours",
    summary: "Practical changes that reduce evening slowdowns.",
    category: "Connectivity",
    updated: "Updated 4 days ago",
    steps: [
      "Run a speed test on a wired device to rule out the line.",
      "Move busy devices to the 5 GHz band.",
      "Enable quality-of-service for calls and streaming.",
    ],
  },
  {
    id: "kb-7",
    title: "When to replace a router",
    summary: "Signs that hardware, not settings, is the cause.",
    category: "Hardware",
    updated: "Updated 2 weeks ago",
    steps: [
      "Settings reset after every reboot despite a firmware update.",
      "The device overheats or restarts on its own.",
      "The model no longer receives firmware updates.",
    ],
  },
  {
    id: "kb-8",
    title: "Explaining plan changes and proration",
    summary: "How mid-cycle upgrades appear on the next invoice.",
    category: "Billing",
    updated: "Updated 3 weeks ago",
    steps: [
      "Show the old and new plan prices side by side.",
      "Explain the prorated amount for the remaining days.",
      "Confirm the date the new price applies in full.",
    ],
  },
];
