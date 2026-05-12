export const newsletterConfig = {
  enabled: false,
  provider: "resend",
} as const;

export type NewsletterConfig = typeof newsletterConfig;
