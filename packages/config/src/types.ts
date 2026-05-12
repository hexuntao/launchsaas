export const locales = ["en", "zh"] as const;

export type Locale = (typeof locales)[number];

export type LocalizedText = Record<Locale, string>;

export type FeatureFlagKey =
  | "enableDocs"
  | "enableBlog"
  | "enableCredits"
  | "enableApiKeys"
  | "enableNewsletter"
  | "enableStorage"
  | "enableUserManagement"
  | "enableBilling";

export type ConfigLink = {
  href: string;
  label: LocalizedText;
  external?: boolean;
  feature?: FeatureFlagKey;
};
