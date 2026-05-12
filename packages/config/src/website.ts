import type { LocalizedText } from "./types";

const repositoryUrl = "https://github.com/hexuntao/launchsaas";

export const websiteConfig = {
  name: "LaunchSaaS",
  url: "https://launchsaas.dev",
  webUrl: "https://launchsaas-web.vercel.app",
  docsUrl: "https://launchsaas-docs.vercel.app",
  repositoryUrl,
  deployUrl: `https://vercel.com/new/clone?repository-url=${repositoryUrl}`,
  logo: {
    src: "/logo.svg",
    alt: "LaunchSaaS",
  },
  icon: {
    src: "/icon.svg",
    docsSrc: "/images/icon.svg",
  },
  description: {
    en: "Production-grade SaaS starter built on LaunchBase",
    zh: "基于 LaunchBase 的生产级 SaaS starter",
  } satisfies LocalizedText,
  extendedDescription: {
    en: "Production-grade SaaS starter built on LaunchBase, with a clear path toward auth, billing, credits, workers, docs, and deployment.",
    zh: "基于 LaunchBase 的生产级 SaaS starter，为 auth、billing、credits、worker、docs 和部署能力保留清晰演进路径。",
  } satisfies LocalizedText,
  attribution: {
    foundation: "Built on LaunchBase",
    upstream: "LaunchBase is derived from upstream stack-found/vazen.",
    upstreamUrl: "https://github.com/stack-found/vazen",
  },
} as const;

export type WebsiteConfig = typeof websiteConfig;
