export const authConfig = {
  appName: "LaunchSaaS",
  loginPath: "/auth/login",
  errorPath: "/auth/error",
  callbackPath: "/",
  providers: {
    google: true,
    github: false,
    emailPassword: false,
  },
} as const;

export type AuthConfig = typeof authConfig;
