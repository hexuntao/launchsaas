import { sidebarConfig } from "./sidebar";
import { websiteConfig } from "./website";

export const docsConfig = {
  title: "LaunchSaaS Docs",
  titleTemplate: "%s | LaunchSaaS Docs",
  description: "Developer documentation for LaunchSaaS, a production-grade SaaS starter built on LaunchBase.",
  url: websiteConfig.docsUrl,
  baseUrl: "/docs",
  sidebar: sidebarConfig,
} as const;

export type DocsConfig = typeof docsConfig;
