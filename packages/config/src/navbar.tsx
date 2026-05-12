import type { ConfigLink } from "./types";
import { routesConfig } from "./routes";
import { websiteConfig } from "./website";

export const navbarConfig: ConfigLink[] = [
  {
    href: websiteConfig.docsUrl,
    label: {
      en: "Docs",
      zh: "文档",
    },
    external: true,
    feature: "enableDocs",
  },
  {
    href: "#templates",
    label: {
      en: "Templates",
      zh: "模板",
    },
  },
  {
    href: "#packages",
    label: {
      en: "Packages",
      zh: "包",
    },
  },
  {
    href: routesConfig.blog,
    label: {
      en: "Blog",
      zh: "博客",
    },
    feature: "enableBlog",
  },
  {
    href: websiteConfig.repositoryUrl,
    label: {
      en: "GitHub",
      zh: "GitHub",
    },
    external: true,
  },
] as const;

export type NavbarConfig = typeof navbarConfig;
