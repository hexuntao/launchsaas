import { LanguageSelect, LanguageSelectText } from "@/components/language-select";
import { getLocalizedPath, i18n, type Locale } from "@/lib/i18n";
import { websiteConfig } from "@repo/config";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

type BaseOptions = {
  docsSidebarToolbar?: boolean;
};

export function baseOptions(locale: Locale = "en", options: BaseOptions = {}): BaseLayoutProps {
  const useDocsSidebarToolbar = options.docsSidebarToolbar === true;

  return {
    i18n: useDocsSidebarToolbar ? false : i18n,
    slots: useDocsSidebarToolbar
      ? undefined
      : {
          languageSelect: {
            root: LanguageSelect,
            text: LanguageSelectText,
          },
        },
    themeSwitch: useDocsSidebarToolbar ? { enabled: false } : undefined,
    nav: {
      url: getLocalizedPath(locale, "/"),
      title: (
        <div className="flex items-center gap-2">
          <img src={websiteConfig.icon.docsSrc} alt={websiteConfig.logo.alt} className="h-7 w-auto dark:invert" />
          <span className="text-lg font-semibold tracking-normal">{websiteConfig.name}</span>
        </div>
      ),
    },
    githubUrl: useDocsSidebarToolbar ? undefined : websiteConfig.repositoryUrl,
  };
}
