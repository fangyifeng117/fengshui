import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TempleDirectory } from "@/components/TempleDirectory";
import { DEFAULT_ANNOUNCEMENT } from "@/lib/public-config";
import { copy } from "@/lib/i18n/messages";
import { filterTemples, plottedTemples, temples, templeCount } from "@/lib/temple-directory";

describe("published temple directory", () => {
  it("keeps the 1983 notice count and does not invent coordinates", () => {
    expect(temples.filter((item) => item.tradition === "佛教")).toHaveLength(142);
    expect(temples.filter((item) => item.tradition === "道教")).toHaveLength(21);
    expect(templeCount()).toBe(163);
    expect(plottedTemples()).toHaveLength(12);
    for (const item of temples) {
      expect(item.name.length).toBeGreaterThan(0);
      expect(item.province.length).toBeGreaterThan(0);
      expect(["佛教", "道教"]).toContain(item.tradition);
      expect(item.source).toContain("国发〔1983〕60号");
      if (item.lat !== undefined) expect(item.coordLevel).toBe("city");
    }
    const chongqing = temples.filter((item) => item.locality === "重庆市");
    expect(chongqing.map((item) => item.name).sort()).toEqual(["慈云寺", "罗汉寺"]);
    expect(chongqing.every((item) => item.province === "四川")).toBe(true);
    expect(filterTemples({ province: "浙江", q: "灵隐" })).toHaveLength(1);
    expect(temples.some((item) => item.name === "栖贤寺")).toBe(false);
    expect(temples.some((item) => item.name === "弘福寺")).toBe(false);
  });

  it("renders a browse-only directory in both languages", () => {
    const chinese = renderToStaticMarkup(<TempleDirectory locale="zh" />);
    const english = renderToStaticMarkup(<TempleDirectory locale="en" province="浙江" q="灵隐" />);
    expect(chinese).toContain("寺庙名录");
    expect(chinese).toContain("本站不是寺庙官方商户，不代寺庙接单。");
    expect(chinese).toContain("灵隐寺在这里只作为地名收录。");
    expect(chinese).toContain("现已录入 163 座");
    expect(chinese).toContain("国发〔1983〕60号");
    expect(chinese).toContain("只能浏览。这个页面不能发起订单。");
    expect(chinese).toContain('action="/zh/temples"');
    expect(chinese).not.toContain("501");
    expect(chinese).not.toContain("可下单");
    expect(chinese).not.toContain("求财");
    expect(chinese).not.toContain("立即祈福");
    expect(chinese).not.toContain("<button>Add");
    expect(english).toContain("This site is not an official temple merchant and does not take orders for temples.");
    expect(english).toContain("Lingyin Temple is included here as a listed place name.");
    expect(english).toContain("Browse only. This page cannot start an order.");
    expect(english).toContain("灵隐寺");
    expect(english).not.toContain("净慈寺");
    expect(copy("zh").announcement).toBe("2026 马年本命年 | 188 美元手串全球包邮");
    expect(copy("en").announcement).toBe(DEFAULT_ANNOUNCEMENT);
    expect(copy("en").announcement).not.toContain("$");
    expect(copy("zh").nav.shop).toBe("选购");
    expect(copy("en").nav.shop).toBe("Shop");
    expect(copy("en").nav.cart).toBe("Cart");
  });
});