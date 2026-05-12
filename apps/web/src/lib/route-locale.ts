import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export async function getRouteLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;

  if (!isLocale(lang) || lang === "en") {
    notFound();
  }

  return lang;
}

export function generateZhStaticParams() {
  return [{ lang: "zh" }];
}
