import { MarketingPlaceholderPage } from "@/components/marketing-placeholder-page";
import { getRouteLocale } from "@/lib/route-locale";

export default async function Page(props: { params: Promise<{ lang: string; slug: string }> }) {
  const [locale, { slug }] = await Promise.all([getRouteLocale(props.params), props.params]);

  return <MarketingPlaceholderPage locale={locale} pageKey="blogPost" slug={slug} />;
}
