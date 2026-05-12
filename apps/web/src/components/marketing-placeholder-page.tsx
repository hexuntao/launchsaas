import { getDictionary, getLocalizedPath, type Locale } from "@/lib/i18n";
import { buttonVariants } from "@repo/ui/button";
import { cn } from "@repo/ui/lib/utils";

export type MarketingPageKey = keyof ReturnType<typeof getDictionary>["marketingPages"]["pages"];

export function MarketingPlaceholderPage({
  locale,
  pageKey,
  slug,
}: {
  locale: Locale;
  pageKey: MarketingPageKey;
  slug?: string;
}) {
  const dictionary = getDictionary(locale);
  const page = dictionary.marketingPages.pages[pageKey];

  return (
    <main className="bg-background text-foreground min-h-svh">
      <div className="mx-auto flex min-h-svh w-full max-w-5xl flex-col px-5 py-8 sm:px-8">
        <header className="flex items-center justify-between gap-4">
          <a href={getLocalizedPath(locale, "/")} className="font-asul text-2xl font-medium">
            LaunchSaaS
          </a>
          <a
            href={getLocalizedPath(locale, "/")}
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-4")}
          >
            {dictionary.marketingPages.home}
          </a>
        </header>

        <section className="flex flex-1 items-center py-16">
          <div className="w-full">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="border-border bg-muted text-muted-foreground rounded-full border px-3 py-1 text-xs">
                {dictionary.marketingPages.label}
              </span>
              <span className="border-border rounded-full border px-3 py-1 text-xs">
                {dictionary.marketingPages.planned}
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl leading-tight font-semibold sm:text-5xl">{page.title}</h1>
            <p className="text-muted-foreground mt-5 max-w-2xl text-base leading-7">{page.description}</p>

            {slug ? (
              <p className="font-commitmono border-border bg-muted mt-6 inline-flex max-w-full rounded-lg border px-3 py-2 text-sm">
                <span className="text-muted-foreground mr-2">{dictionary.marketingPages.slugLabel}:</span>
                <span className="truncate">{slug}</span>
              </p>
            ) : null}

            <div className="mt-10 grid gap-3 md:grid-cols-2">
              {page.details.map((detail) => (
                <div key={detail} className="border-border bg-card rounded-xl border p-5">
                  <span className="bg-foreground mb-5 block size-2 rounded-full" aria-hidden="true" />
                  <p className="text-sm leading-6">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
