import { AuthPlaceholderPage } from "@/components/auth-placeholder-page";
import { generateZhStaticParams, getRouteLocale } from "@/lib/route-locale";

export default async function Page(props: { params: Promise<{ lang: string }> }) {
  const locale = await getRouteLocale(props.params);

  return <AuthPlaceholderPage locale={locale} pageKey="forgotPassword" />;
}

export const generateStaticParams = generateZhStaticParams;
