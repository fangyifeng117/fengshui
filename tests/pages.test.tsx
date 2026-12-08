import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CheckoutDesk } from "@/components/CheckoutDesk";
import { Footer } from "@/components/Footer";
import PrivacyPage from "@/app/[locale]/legal/privacy/page";
import TermsPage from "@/app/[locale]/legal/terms/page";
import { BRAND_NAME, BRAND_NAME_EN, COPYRIGHT_LINE, publicConfig } from "@/lib/public-config";
import { ProductDetail, PRODUCT_MODULE_ORDER } from "@/components/ProductDetail";
import { getProductBySlug, getProducts, getRelatedProducts } from "@/lib/catalog";
import { describeCheckout } from "@/lib/commerce/present";
import { EXACT_DISCLAIMER, SERVICE_DRAFT_DISCLAIMER } from "@/lib/disclaimer";
import { BrandLockup } from "@/components/BrandLockup";
import { HomeScreen } from "@/components/HomeScreen";
import { generateMetadata as homeMetadata } from "@/app/[locale]/page";
import { generateMetadata as privacyMetadata } from "@/app/[locale]/legal/privacy/page";
import { SITE_TITLE } from "@/lib/seo";

describe("page structure", () => {
  it("keeps the product modules in the required order and prints the exact disclaimer", () => {
    const product = getProductBySlug("sample-red-cord-bracelet");
    if (!product) throw new Error("missing product");
    const html = renderToStaticMarkup(<ProductDetail product={product} related={getRelatedProducts(product)} />);
    const positions = PRODUCT_MODULE_ORDER.map((id) => html.indexOf(`data-module="${id}"`));
    expect(positions.every((position) => position >= 0)).toBe(true);
    for (let index = 1; index < positions.length; index += 1) {
      expect(positions[index]).toBeGreaterThan(positions[index - 1] ?? -1);
    }
    expect(PRODUCT_MODULE_ORDER).toEqual([
      "breadcrumb",
      "gallery",
      "purchase",
      "benefits",
      "trust",
      "specs",
      "use",
      "disclaimer",
      "faq",
      "related",
    ]);
    expect(html).toContain(EXACT_DISCLAIMER);
    expect(html).toContain(SERVICE_DRAFT_DISCLAIMER);
    expect(html).toContain("Details to be confirmed");
    expect(html).not.toContain("Add to cart");
    expect(html).not.toContain("/illustrations/");
    expect(html).not.toMatch(/\$\d/);
  });

  it("uses the site phrase as the document title", async () => {
    const english = await homeMetadata({ params: Promise.resolve({ locale: "en" }) });
    const chinese = await homeMetadata({ params: Promise.resolve({ locale: "zh" }) });
    const privacy = await privacyMetadata({ params: Promise.resolve({ locale: "en" }) });
    expect(english.title).toEqual({ absolute: SITE_TITLE.en });
    expect(chinese.title).toEqual({ absolute: SITE_TITLE.zh });
    expect(english.openGraph && "title" in english.openGraph ? english.openGraph.title : "").toBe(SITE_TITLE.en);
    expect(privacy.title).toEqual({ absolute: `Privacy | ${SITE_TITLE.en}` });
    expect(JSON.stringify(english)).not.toContain("Samples — Demo");
    expect(JSON.stringify(chinese)).not.toContain("样品 — Demo");
    expect(SITE_TITLE.en).toBe("福瑞祈福 | Furui Blessings");
    expect(SITE_TITLE.zh).toBe(SITE_TITLE.en);
    expect(publicConfig.brandName).toBe(BRAND_NAME);
    expect(BRAND_NAME).toBe("福瑞祈福");
    expect(BRAND_NAME_EN).toBe("Furui Blessings");
    expect(JSON.stringify(english)).not.toContain("神秘东方");
    expect(JSON.stringify(english)).not.toContain("东方福瑞");
    expect(JSON.stringify(english)).not.toContain("护佑一生");
    expect(JSON.stringify(english)).not.toContain("Furui Qifu");
    expect(JSON.stringify(english)).not.toContain("Dongfang Furui");
    const lockup = renderToStaticMarkup(<BrandLockup />);
    expect(lockup).toContain("福瑞祈福");
    expect(lockup).toContain("FURUI BLESSINGS");
    expect(lockup).toContain("福");
    expect(lockup).not.toContain("文福瑞");
    expect(lockup).not.toContain("护佑一生");
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).toContain("#9e2a2a");
    expect(css).toContain("#7d2222");
    expect(css).toContain("#2a1814");
    expect(css).toContain("#fbf6ef");
    expect(css).toContain("#fac775");
    expect(css).not.toContain("#4c1d6e");
    expect(css).not.toContain("#791f1f");
    expect(css).not.toContain("#a32d2d");
    expect(css).not.toContain("#501313");
    expect(JSON.stringify(getProducts())).not.toContain("护佑一生");
    expect(JSON.stringify(getProducts())).not.toContain("神秘东方");
  });

  it("orders the home page and shows the short footer disclaimer", () => {
    const html = renderToStaticMarkup(<HomeScreen />);
    const hero = html.indexOf('data-section="hero"');
    const featured = html.indexOf('data-section="featured"');
    const places = html.indexOf('data-section="places"');
    const faq = html.indexOf('data-section="faq"');
    expect(hero).toBeLessThan(featured);
    expect(featured).toBeLessThan(places);
    expect(places).toBeLessThan(faq);
    const heroHtml = html.slice(hero, featured);
    expect(heroHtml).toContain("Your prayer errand, I can help");
    expect(heroHtml).toContain(
      "Tell me the temple, and I will go and make the request. China only, and only if it can actually be arranged. This is not an official temple service.",
    );
    expect(heroHtml).toContain("A person makes the request. The charge is the errand fee.");
    expect(heroHtml).toContain("Lingyin Temple");
    expect(heroHtml).toContain("Putuo Mountain");
    expect(heroHtml).toContain("Wutai Mountain");
    expect(heroHtml).toContain("Jiuhua Mountain");
    expect(heroHtml).toContain("Emei Mountain");
    expect(heroHtml).toContain("Homepage display");
    expect(heroHtml).toContain("Recorded temples");
    expect(heroHtml).toContain("Schematic route");
    expect(heroHtml).toContain("View all 163 recorded temples");
    expect(heroHtml).toContain('href="/temples"');
    expect(heroHtml).toContain('href="/blessing/offering-lamps"');
    expect(heroHtml).toContain('href="/products/babao-liuli-bracelet"');
    expect(heroHtml).not.toContain("/media/products/babao-liuli");
    expect(heroHtml).not.toContain("Shop the bracelet");
    expect(heroHtml).not.toContain("501");
    expect(heroHtml).not.toContain("<form");
    expect(heroHtml).not.toContain("Add to cart");
    expect(html).not.toMatch(/<title[\s>]/);
    expect(heroHtml).toContain('aria-label="Lingyin Temple (灵隐寺)"');
    const lamps = html.slice(html.indexOf('data-section="lamps"'), html.indexOf('data-section="trust"'));
    expect(lamps).toContain("Errand fee options");
    expect(lamps).toContain("Proposed: 1-day lamp, USD 29");
    expect(lamps).toContain("Proposed: 7-day lamp, USD 49");
    expect(lamps).toContain("Proposed: 49-day lamp, USD 99");
    expect(lamps).toContain("Proposed: annual lamp, USD 199");
    expect(lamps).toContain("not for sale");
    const featuredHtml = html.slice(featured, html.indexOf('data-section="lamps"'));
    expect(featuredHtml).toContain("/media/products/babao-liuli.jpg");
    expect(featuredHtml).toContain("/media/products/goat-year-red-string-coiled-calligraphy.jpg");
    const chinese = renderToStaticMarkup(<HomeScreen locale="zh" />);
    const zhHero = chinese.slice(chinese.indexOf('data-section="hero"'), chinese.indexOf('data-section="featured"'));
    expect(zhHero).toContain("你的祈福，我来帮忙");
    expect(zhHero).toContain("告诉我寺庙，我来代跑代请。仅限中国境内，以实际可安排为准，不是寺庙官方服务。");
    expect(zhHero).toContain("专人代请 · 只收跑腿服务费");
    expect(zhHero).toContain("供灯代请");
    expect(zhHero).toContain("查看全部 163 座寺庙");
    expect(zhHero).toContain("灵隐寺");
    expect(zhHero).toContain("普陀山");
    expect(zhHero).toContain("五台山");
    expect(zhHero).toContain("九华山");
    expect(zhHero).toContain("峨眉山");
    expect(zhHero).toContain("首页展示");
    expect(zhHero).toContain("已收录名寺");
    expect(zhHero).toContain("祈福线路示意");
    expect(zhHero).toContain('href="/zh/temples"');
    expect(zhHero).toContain('href="/zh/blessing/offering-lamps"');
    expect(zhHero).not.toContain("无论哪座");
    expect(zhHero).not.toContain("求财");
    expect(zhHero).not.toContain("立即祈福");
    expect(zhHero).not.toContain("501");
    expect(zhHero).not.toContain("可下单");
    expect(zhHero).not.toContain("选购手串");
    expect(zhHero).not.toContain("babao-liuli.jpg");
    expect(zhHero).not.toContain("护佑一生");
    expect(chinese).not.toMatch(/<title[\s>]/);
    expect(zhHero).toContain('aria-label="广济寺"');
    const zhLamps = chinese.slice(chinese.indexOf('data-section="lamps"'), chinese.indexOf('data-section="trust"'));
    expect(zhLamps).toContain("拟定：一天灯，USD 29");
    expect(zhLamps).toContain("拟定：七天灯，USD 49");
    expect(zhLamps).toContain("拟定：四十九天灯，USD 99");
    expect(zhLamps).toContain("拟定：常年灯，USD 199");
    expect(zhLamps.match(/现在不能购买/g)?.length).toBe(5);
    expect(html).toContain("Wutai Mountain");
    expect(html).toContain("Not a specific temple, and not an authorized partnership.");
    expect(html).toContain("Are the pictures of real stock?");
    const footer = renderToStaticMarkup(<Footer />);
    expect(footer).toContain("For decorative &amp; cultural use only — no results guaranteed.");
    expect(footer).toContain("Full disclaimer.");
    expect(footer).toContain("杭州蜂鸟社信息科技有限公司");
    expect(footer).toContain("浙江省杭州市余杭区五常街道联创街133号1幢5001-1室");
    expect(footer).not.toContain("not confirmed");
    expect(footer).not.toContain("TODO");
    expect(footer).toContain(`mailto:${publicConfig.supportEmail}`);
    expect(footer).toContain("Customer support:");
    expect(footer).toContain("https://furuiqifu.com");
    expect(footer).toContain("福瑞祈福 · FURUI BLESSINGS");
    expect(footer).toContain(COPYRIGHT_LINE);
    expect(COPYRIGHT_LINE).toBe("© 2026 文福瑞 · Furui Blessings · furuiqifu.com");
    expect(footer).toContain("杭州蜂鸟社信息科技有限公司");
  });

  it("uses the support address as the privacy contact on the merchant draft", async () => {
    expect(publicConfig.supportEmail).toBe("fangyifeng117@gmail.com");
    const terms = renderToStaticMarkup(await TermsPage({ params: Promise.resolve({ locale: "en" }) }));
    expect(terms).toContain(`mailto:${publicConfig.supportEmail}`);
    expect(terms).toContain("worldwide");
    expect(terms).not.toContain("TODO");
    const privacy = renderToStaticMarkup(await PrivacyPage({ params: Promise.resolve({ locale: "en" }) }));
    expect(privacy).toContain("杭州蜂鸟社信息科技有限公司");
    expect(privacy).toContain("Privacy questions use the customer-service email above.");
    expect(privacy).toContain("Payment is off.");
    expect(privacy).not.toContain("Merchant draft");
    expect(privacy).not.toMatch(/draft/i);
    expect(terms).not.toContain("Merchant draft");
    expect(terms).not.toMatch(/draft/i);
    expect(privacy).not.toContain("TODO");
  });

  it("renders checkout as a closed test preview", () => {
    const closed = describeCheckout({ configured: true, demoBlocked: false, liveDenied: false, empty: false });
    const html = renderToStaticMarkup(<CheckoutDesk state={closed} />);
    expect(html).toContain('data-payment-state="payments_closed"');
    expect(html).toContain("Payment is off");
    expect(html).toContain("Payment is off.");
    expect(html).not.toContain("paypal.com/sdk");
  });
});
