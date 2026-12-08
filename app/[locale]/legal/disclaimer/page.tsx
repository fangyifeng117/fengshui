import { ExactDisclaimer } from "@/components/ExactDisclaimer";
import { MerchantIdentity } from "@/components/MerchantIdentity";
import { ZH_EXACT_DISCLAIMER } from "@/lib/disclaimer";
import { asLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const active = asLocale(locale);
  return pageMetadata({
    title: active === "zh" ? "免责声明" : "Disclaimer",
    description:
      active === "zh" ? "固定英文免责声明，并附中文译文。" : "The fixed English disclaimer, with the seller named.",
    path: "/legal/disclaimer",
    locale,
  });
}

export default async function DisclaimerPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  return (
    <article className="page prose-page">
      <h1>{locale === "zh" ? "免责声明" : "Disclaimer"}</h1>
      <p>
        {locale === "zh"
          ? "下面的英文段落按原文保留。经营者见本页。支付仍关闭。"
          : "The English paragraph below stays in its required wording. The seller is named here. Payment is off."}
      </p>
      <MerchantIdentity locale={locale} />
      <ExactDisclaimer translation={locale === "zh" ? ZH_EXACT_DISCLAIMER : undefined} />
    </article>
  );
}
