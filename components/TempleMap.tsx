import Link from "next/link";
import { copy } from "@/lib/i18n/messages";
import { hrefFor, type Locale } from "@/lib/locale";
import { HOMEPAGE_PLACES, plottedTemples, templeCount, type MapPlace } from "@/lib/temple-directory";

const LABEL_OFFSET: Record<string, [number, number]> = {
  wutai: [12, -16],
  emei: [-58, -8],
  jiuhua: [-50, -18],
  lingyin: [-22, 28],
  putuo: [16, 6],
};

const CHINA: Array<[number, number]> = [
  [124.2, 39.8],
  [121.4, 39.2],
  [122.4, 37.4],
  [120.8, 36.1],
  [122.1, 31.5],
  [121.6, 29.8],
  [121.8, 28.1],
  [120.4, 26.2],
  [119.3, 25.2],
  [117.6, 23.6],
  [114.2, 22.5],
  [110.3, 21.2],
  [109.5, 21.5],
  [108.2, 21.6],
  [106.6, 22.8],
  [104.8, 22.6],
  [102.2, 22.4],
  [101.0, 21.6],
  [99.2, 22.5],
  [97.6, 24.1],
  [98.6, 25.8],
  [97.4, 28.2],
  [92.2, 27.8],
  [88.8, 27.6],
  [85.2, 28.2],
  [82.4, 30.2],
  [79.0, 32.4],
  [78.2, 35.2],
  [75.8, 37.0],
  [73.6, 39.4],
  [76.4, 40.6],
  [80.8, 42.2],
  [85.4, 47.2],
  [90.6, 47.8],
  [95.8, 44.2],
  [104.2, 41.8],
  [111.2, 43.6],
  [116.8, 46.6],
  [119.8, 47.2],
  [124.4, 53.2],
  [126.8, 51.6],
  [131.2, 47.6],
  [134.6, 48.2],
  [134.2, 47.4],
  [130.8, 42.8],
  [128.2, 41.4],
  [124.2, 39.8],
];

const YELLOW: Array<[number, number]> = [
  [96.2, 34.8],
  [100.4, 35.4],
  [103.2, 36.2],
  [106.4, 37.4],
  [109.2, 37.6],
  [111.4, 35.6],
  [113.6, 34.8],
  [116.2, 36.2],
  [118.4, 37.4],
  [119.1, 37.6],
];

const YANGTZE: Array<[number, number]> = [
  [97.2, 32.6],
  [100.2, 30.4],
  [102.8, 29.6],
  [104.6, 29.4],
  [106.8, 29.6],
  [109.4, 30.6],
  [111.6, 30.4],
  [114.2, 30.4],
  [116.4, 31.2],
  [118.6, 32.0],
  [120.8, 32.0],
  [121.6, 31.4],
];

const ROUTES: Array<[string, string]> = [
  ["wutai", "jiuhua"],
  ["jiuhua", "lingyin"],
  ["lingyin", "putuo"],
  ["wutai", "emei"],
  ["emei", "jiuhua"],
];

function project(lng: number, lat: number): [number, number] {
  const x = ((lng - 73) / 62) * 560 + 40;
  const y = ((54 - lat) / 36) * 390 + 24;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

function points(path: Array<[number, number]>): string {
  return path.map(([lng, lat]) => project(lng, lat).join(",")).join(" ");
}

function placePoint(id: string): MapPlace {
  const place = HOMEPAGE_PLACES.find((item) => item.id === id);
  if (!place) throw new Error(`missing map place ${id}`);
  return place;
}

export function TempleMap({ locale, showButton = false }: { locale: Locale; showButton?: boolean }) {
  const text = copy(locale);
  const count = templeCount();
  const patternId = showButton ? "home-dots" : "directory-dots";
  return (
    <section className="map-card" aria-label={text.home.mapTitle}>
      <div>
        <h2>{text.home.mapTitle}</h2>
        <p>{text.home.mapNote}</p>
      </div>
      <svg className="temple-map" viewBox="0 0 640 460" role="img" aria-label={text.home.mapTitle}>
        <defs>
          <pattern id={patternId} width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="1.4" cy="1.4" r="1" fill="#e4d2ae" />
          </pattern>
        </defs>
        <polygon points={points(CHINA)} fill={`url(#${patternId})`} stroke="#c6a15b" strokeWidth="1.2" />
        <polyline points={points(YELLOW)} fill="none" stroke="#c6a15b" strokeWidth="1.6" strokeLinejoin="round" />
        <polyline points={points(YANGTZE)} fill="none" stroke="#c6a15b" strokeWidth="1.6" strokeLinejoin="round" />
        {ROUTES.map(([from, to]) => {
          const start = placePoint(from);
          const end = placePoint(to);
          return (
            <line
              key={`${from}-${to}`}
              x1={project(start.lng, start.lat)[0]}
              y1={project(start.lng, start.lat)[1]}
              x2={project(end.lng, end.lat)[0]}
              y2={project(end.lng, end.lat)[1]}
              stroke="#c6a15b"
              strokeWidth="1.2"
              strokeDasharray="5 4"
            />
          );
        })}
        {plottedTemples().map((temple) => {
          const [x, y] = project(temple.lng ?? 0, temple.lat ?? 0);
          return <circle key={temple.id} cx={x} cy={y} r="3.2" fill="#c6a15b"><title>{temple.name}</title></circle>;
        })}
        {HOMEPAGE_PLACES.map((place) => {
          const [x, y] = project(place.lng, place.lat);
          const [dx, dy] = LABEL_OFFSET[place.id] ?? [8, -12];
          const label = place.nameZh;
          const caption = locale === "zh" ? place.nameZh : `${place.nameEn} (${place.nameZh})`;
          return (
            <g key={place.id}>
              <title>{caption}</title>
              <circle cx={x} cy={y} r="10" fill="none" stroke="#9e2a2a" strokeWidth="1.4" />
              <circle cx={x} cy={y} r="4.5" fill="#9e2a2a" />
              <text
                x={x + dx}
                y={y + dy}
                fill="#2a1814"
                fontSize="13"
                fontFamily="Georgia, serif"
                stroke="#fffdf8"
                strokeWidth="3"
                paintOrder="stroke"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
      <ul className="map-legend">
        <li>
          <span>
            <i className="legend-home" aria-hidden="true" />
            {text.home.legendHome}
          </span>
        </li>
        <li>
          <span>
            <i className="legend-listed" aria-hidden="true" />
            {text.home.legendListed}
          </span>
        </li>
        <li>
          <span>
            <i className="legend-route" aria-hidden="true" />
            {text.home.legendRoute}
          </span>
        </li>
      </ul>
      {showButton ? (
        <Link className="button-ghost" href={hrefFor(locale, "/temples")}>
          {locale === "zh" ? `查看全部 ${count} 座寺庙 →` : `View all ${count} recorded temples →`}
        </Link>
      ) : null}
    </section>
  );
}
