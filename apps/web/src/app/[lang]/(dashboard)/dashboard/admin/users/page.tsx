import { DashboardPlaceholderPage } from "@/components/dashboard-placeholder-page";
import { generateZhStaticParams, getRouteLocale } from "@/lib/route-locale";

export default async function Page(props: { params: Promise<{ lang: string }> }) {
  const locale = await getRouteLocale(props.params);

  return <DashboardPlaceholderPage locale={locale} pageKey="adminUsers" requireAdmin />;
}

export const generateStaticParams = generateZhStaticParams;
