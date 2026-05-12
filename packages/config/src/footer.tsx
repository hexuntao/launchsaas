import type { ConfigLink, LocalizedText } from "./types";
import { routesConfig } from "./routes";
import { websiteConfig } from "./website";

const footerLinks: ConfigLink[] = [
  {
    href: websiteConfig.repositoryUrl,
    label: {
      en: "GitHub",
      zh: "GitHub",
    },
    external: true,
  },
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
    href: "/LICENSE",
    label: {
      en: "License",
      zh: "License",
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
];

export const footerConfig = {
  text: {
    en: "Production-grade TypeScript starter. MIT licensed with upstream attribution preserved.",
    zh: "生产级 TypeScript starter。MIT 许可，并保留上游署名。",
  } satisfies LocalizedText,
  links: footerLinks,
} as const;

export type FooterConfig = typeof footerConfig;
