export const sidebarConfig = {
  rootTitle: "LaunchSaaS",
  groups: [
    "Getting Started",
    "Configuration",
    "Architecture",
    "AI Coding",
    "Security",
    "Reference",
  ],
} as const;

export type SidebarConfig = typeof sidebarConfig;
