export const routesConfig = {
  home: "/",
  docs: "/docs",
  pricing: "/pricing",
  blog: "/blog",
  changelog: "/changelog",
  legal: {
    privacy: "/legal/privacy",
    terms: "/legal/terms",
  },
  auth: {
    login: "/auth/login",
    error: "/auth/error",
  },
  dashboard: "/dashboard",
  settings: "/settings",
  billing: "/billing",
  credits: "/credits",
  apiKeys: "/api-keys",
  admin: "/admin",
} as const;

export type RoutesConfig = typeof routesConfig;
