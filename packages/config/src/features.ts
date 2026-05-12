export const featuresConfig = {
  enableDocs: true,
  enableBlog: false,
  enableCredits: false,
  enableApiKeys: false,
  enableNewsletter: false,
  enableStorage: false,
  enableUserManagement: false,
  enableBilling: false,
} as const;

export type FeaturesConfig = typeof featuresConfig;
