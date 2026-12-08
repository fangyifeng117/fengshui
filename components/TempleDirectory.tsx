import { TempleMap } from "@/components/TempleMap";
import { copy } from "@/lib/i18n/messages";
import { hrefFor, type Locale } from "@/lib/locale";
import { filterTemples, provinceLabel, provinces, templeCount, TEMPLE_SOURCE } from "@/lib/temple-directory";

export function TempleDirectory({
  locale,
  province = "",
  q = "",
}: {
  locale: Locale;
  province?: string;
  q?: string;
}) {
  const text = copy(locale);
  const rows = filterTemples({ province, q });
  const count = templeCount();
  return (
    <div className="page">
      <p className="kicker">{text.home.kicker}</p>
      <h1>{text.directory.title}</h1>
      <p className="lede">{text.directory.lede}</p>
      <p>{text.directory.notMerchant}</p>
      <p>{text.directory.lingyinNote}</p>
      <p>
        {text.directory.sourceLead}
        {TEMPLE_SOURCE}
      </p>
      <p>
        {locale === "zh"
          ? `现已录入 ${count} 座。这是这份公布名单的数量，不是合作数量。`
          : `${count} names are recorded from this published notice. That is not a partnership count.`}
      </p>
      <form className="filters" method="get" action={hrefFor(locale, "/temples")}>
        <label>
          {text.directory.province}
          <select name="province" defaultValue={province}>
            <option value="">{text.directory.allProvinces}</option>
            {provinces().map((item) => (
              <option key={item} value={item}>
                {provinceLabel(item, locale)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {text.directory.name}
          <input name="q" defaultValue={q} />
        </label>
        <button className="button-ghost" type="submit">
          {text.directory.apply}
        </button>
      </form>
      <TempleMap locale={locale} />
      <p>{text.directory.coordNote}</p>
      <p>
        {locale === "zh" ? `显示 ${rows.length} 条。` : `Showing ${rows.length}.`} {text.directory.browse}
      </p>
      {rows.length === 0 ? <p>{text.directory.empty}</p> : null}
      <ul className="directory-list">
        {rows.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>
            {item.showcase ? <span className="showcase-mark">{text.home.legendHome}</span> : null}
            <span>
              {provinceLabel(item.province, locale)}
              {item.locality ? ` · ${item.locality}` : ""} · {item.tradition}
            </span>
            <span>
              {text.directory.sourceLead}
              {item.source}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
