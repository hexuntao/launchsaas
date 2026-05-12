import { MarketingPlaceholderPage } from "@/components/marketing-placeholder-page";
import { generateZhStaticParams, getRouteLocale } from "@/lib/route-locale";

export default async function Page(props: { params: Promise<{ lang: string }> }) {
  const locale = await getRouteLocale(props.params);

  return <MarketingPlaceholderPage locale={locale} pageKey="changelog" />;
}

export const generateStaticParams = generateZhStaticParams;
