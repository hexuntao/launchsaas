import { getDictionary, getLocalizedPath, type Locale } from "@/lib/i18n";
import { buttonVariants } from "@repo/ui/button";
import { cn } from "@repo/ui/lib/utils";

export type AuthPageKey = keyof ReturnType<typeof getDictionary>["authPages"]["pages"];

export function AuthPlaceholderPage({ locale, pageKey }: { locale: Locale; pageKey: AuthPageKey }) {
  const dictionary = getDictionary(locale);
  const page = dictionary.authPages.pages[pageKey];

  return (
    <main className="bg-background text-foreground flex min-h-svh items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <a href={getLocalizedPath(locale, "/")} className="font-asul text-3xl font-medium">
          LaunchSaaS
        </a>
        <div className="border-border bg-card mt-8 rounded-2xl border p-6 shadow-[var(--shadow-subtle)]">
          <span className="text-muted-foreground text-xs">{dictionary.authPages.label}</span>
          <h1 className="mt-4 text-2xl font-semibold">{page.title}</h1>
          <p className="text-muted-foreground mt-3 text-sm leading-6">{page.description}</p>
          <p className="border-border bg-muted mt-5 rounded-lg border px-3 py-2 text-sm">{page.action}</p>
          <a
            href={getLocalizedPath(locale, "/auth/login")}
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-6 rounded-full px-4")}
          >
            {dictionary.authPages.backToLogin}
          </a>
        </div>
      </div>
    </main>
  );
}
