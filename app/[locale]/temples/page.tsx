import { TempleDirectory } from "@/components/TempleDirectory";
import { copy } from "@/lib/i18n/messages";
import { asLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const text = copy(asLocale(locale));
  return pageMetadata({
    title: text.directory.title,
    description: text.directory.lede,
    path: "/temples",
    locale,
  });
}

export default async function TemplesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ province?: string; q?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  return <TempleDirectory locale={asLocale(locale)} province={query.province ?? ""} q={query.q ?? ""} />;
}
