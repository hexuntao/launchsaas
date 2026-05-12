import { getServerSession } from "@/lib/auth/session";
import { getDictionary, getLocalizedPath, type Locale } from "@/lib/i18n";
import { buttonVariants } from "@repo/ui/button";
import { cn } from "@repo/ui/lib/utils";
import type { Route } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export type DashboardPageKey = keyof ReturnType<typeof getDictionary>["dashboardPages"]["pages"];

const dashboardLinks = [
  ["overview", "/dashboard"],
  ["settings", "/dashboard/settings"],
  ["billing", "/dashboard/billing"],
  ["credits", "/dashboard/credits"],
  ["apiKeys", "/dashboard/api-keys"],
  ["adminUsers", "/dashboard/admin/users"],
] as const satisfies readonly [DashboardPageKey, string][];

async function requireDashboardSession(locale: Locale, requireAdmin: boolean) {
  await connection();
  const session = await getServerSession();

  if (!session?.user) {
    redirect(getLocalizedPath(locale, "/auth/login") as Route);
  }

  if (requireAdmin && session.user.role !== "admin") {
    redirect(getLocalizedPath(locale, "/dashboard") as Route);
  }

  return session;
}

export async function DashboardPlaceholderPage({
  locale,
  pageKey,
  requireAdmin = false,
}: {
  locale: Locale;
  pageKey: DashboardPageKey;
  requireAdmin?: boolean;
}) {
  const [dictionary, session] = [getDictionary(locale), await requireDashboardSession(locale, requireAdmin)];
  const page = dictionary.dashboardPages.pages[pageKey];

  return (
    <main className="bg-muted text-foreground min-h-svh">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[260px_1fr]">
        <aside className="border-border bg-card rounded-2xl border p-4 lg:min-h-[calc(100svh-3rem)]">
          <a href={getLocalizedPath(locale, "/")} className="font-asul text-2xl font-medium">
            LaunchSaaS
          </a>
          <p className="text-muted-foreground mt-2 text-xs">{dictionary.dashboardPages.productLabel}</p>
          <nav className="mt-8 grid gap-1" aria-label="Dashboard navigation">
            {dashboardLinks.map(([key, path]) => (
              <a
                key={key}
                href={getLocalizedPath(locale, path)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm transition-colors",
                  key === pageKey ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted"
                )}
              >
                {dictionary.dashboardPages.pages[key].title}
              </a>
            ))}
          </nav>
        </aside>

        <section className="border-border bg-background rounded-2xl border p-6 shadow-[var(--shadow-subtle)]">
          <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="text-muted-foreground text-xs">
                {requireAdmin ? dictionary.dashboardPages.adminOnly : dictionary.dashboardPages.signOutLabel}
              </span>
              <h1 className="mt-3 text-3xl font-semibold">{page.title}</h1>
              <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-6">{page.description}</p>
            </div>
            <a
              href={getLocalizedPath(locale, "/")}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-4")}
            >
              {session.user.email ?? session.user.name}
            </a>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {page.cards.map((card) => (
              <article key={card} className="border-border bg-card rounded-xl border p-5">
                <span className="bg-foreground mb-6 block size-2 rounded-full" aria-hidden="true" />
                <h2 className="text-base font-medium">{card}</h2>
                <p className="text-muted-foreground mt-3 text-sm leading-6">
                  {dictionary.marketingPages.planned}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
