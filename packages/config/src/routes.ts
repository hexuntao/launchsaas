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
    signIn: "/sign-in",
    signUp: "/sign-up",
    forgotPassword: "/forgot-password",
    verifyEmail: "/verify-email",
    error: "/auth/error",
  },
  dashboard: "/dashboard",
  settings: "/dashboard/settings",
  billing: "/dashboard/billing",
  credits: "/dashboard/credits",
  apiKeys: "/dashboard/api-keys",
  admin: "/dashboard/admin",
} as const;

export type RoutesConfig = typeof routesConfig;
