import { LoginPage } from "@/components/login-page";
import { generateZhStaticParams, getRouteLocale } from "@/lib/route-locale";

export default async function Page(props: { params: Promise<{ lang: string }> }) {
  const locale = await getRouteLocale(props.params);

  return <LoginPage locale={locale} />;
}

export const generateStaticParams = generateZhStaticParams;
