export const billingConfig = {
  enabled: false,
  provider: "stripe",
  customerPortalPath: "/billing",
  checkoutPath: "/pricing",
} as const;

export type BillingConfig = typeof billingConfig;
