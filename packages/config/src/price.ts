export const priceConfig = {
  currency: "USD",
  plans: [
    {
      id: "starter",
      name: "Starter",
      description: "For validating a SaaS product on the LaunchSaaS foundation.",
      monthlyPrice: 0,
      features: ["Monorepo starter", "Auth foundation", "Docs site foundation"],
      highlighted: false,
    },
    {
      id: "pro",
      name: "Pro",
      description: "Placeholder plan for the future billing TASK.",
      monthlyPrice: 29,
      features: ["Billing-ready config", "Credits-ready config", "Worker-ready structure"],
      highlighted: true,
    },
  ],
} as const;

export type PriceConfig = typeof priceConfig;
