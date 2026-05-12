import { MarketingPlaceholderPage } from "@/components/marketing-placeholder-page";

export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;

  return <MarketingPlaceholderPage locale="en" pageKey="blogPost" slug={slug} />;
}
