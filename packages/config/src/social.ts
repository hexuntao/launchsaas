import { websiteConfig } from "./website";

export const socialConfig = {
  github: {
    href: websiteConfig.repositoryUrl,
    label: "GitHub",
  },
} as const;

export type SocialConfig = typeof socialConfig;
