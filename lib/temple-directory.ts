/** Names as printed in the 1983 State Council notice. Not a partnership list. */

export const TEMPLE_SOURCE =
  "国发〔1983〕60号《国务院批转国务院宗教事务局〈关于确定汉族地区佛道教全国重点寺观的报告〉的通知》（1983年4月9日）附件。名称照公布时写法。";

export type Tradition = "佛教" | "道教";

export type TempleRecord = {
  id: string;
  name: string;
  province: string;
  locality?: string;
  tradition: Tradition;
  source: string;
  showcase?: string;
  lat?: number;
  lng?: number;
  /** City-level schematic position from the locality named in the notice. Not a surveyed temple coordinate. */
  coordLevel?: "city";
};

export type MapPlace = {
  id: string;
  nameZh: string;
  nameEn: string;
  lat: number;
  lng: number;
};

/** Five cultural display points. Coordinates are rounded schematic positions for the named place. */
export const HOMEPAGE_PLACES: MapPlace[] = [
  { id: "wutai", nameZh: "五台山", nameEn: "Wutai Mountain", lat: 39.02, lng: 113.59 },
  { id: "emei", nameZh: "峨眉山", nameEn: "Emei Mountain", lat: 29.52, lng: 103.33 },
  { id: "jiuhua", nameZh: "九华山", nameEn: "Jiuhua Mountain", lat: 30.48, lng: 117.8 },
  { id: "lingyin", nameZh: "灵隐寺", nameEn: "Lingyin Temple", lat: 30.24, lng: 120.1 },
  { id: "putuo", nameZh: "普陀山", nameEn: "Putuo Mountain", lat: 30.01, lng: 122.38 },
];

const PROVINCE_EN: Record<string, string> = {
  北京: "Beijing",
  天津: "Tianjin",
  河北: "Hebei",
  山西: "Shanxi",
  辽宁: "Liaoning",
  吉林: "Jilin",
  黑龙江: "Heilongjiang",
  上海: "Shanghai",
  江苏: "Jiangsu",
  浙江: "Zhejiang",
  安徽: "Anhui",
  福建: "Fujian",
  江西: "Jiangxi",
  山东: "Shandong",
  河南: "Henan",
  湖北: "Hubei",
  湖南: "Hunan",
  广东: "Guangdong",
  广西: "Guangxi",
  四川: "Sichuan",
  贵州: "Guizhou",
  云南: "Yunnan",
  陕西: "Shaanxi",
  宁夏: "Ningxia",
};

/** name, province, locality, showcase group, city-level lat, city-level lng */
type Seed = [string, string, string?, string?, number?, number?];

const BUDDHIST: Seed[] = [
  ["广济寺", "北京", undefined, undefined, 39.9, 116.4],
  ["法源寺", "北京"],
  ["佛牙舍利塔", "北京"],
  ["广化寺", "北京"],
  ["通教寺", "北京"],
  ["雍和宫", "北京"],
  ["西黄寺", "北京"],
  ["大悲院", "天津", undefined, undefined, 39.1, 117.2],
  ["临济塔院", "河北", "正定县"],
  ["普宁寺", "河北", "承德市"],
  ["崇善寺", "山西", "太原市"],
  ["上华严寺", "山西", "大同市"],
  ["玄中寺", "山西", "交城县"],
  ["显通寺", "山西", "五台山", "五台山"],
  ["塔院寺", "山西", "五台山", "五台山"],
  ["菩萨顶", "山西", "五台山", "五台山"],
  ["殊像寺", "山西", "五台山", "五台山"],
  ["罗睺寺", "山西", "五台山", "五台山"],
  ["金阁寺", "山西", "五台山", "五台山"],
  ["广宗寺", "山西", "五台山", "五台山"],
  ["碧山寺（广济茅蓬）", "山西", "五台山", "五台山"],
  ["十方堂", "山西", "五台山", "五台山"],
  ["黛螺顶", "山西", "五台山", "五台山"],
  ["观音洞", "山西", "五台山", "五台山"],
  ["般若寺", "辽宁", "沈阳市"],
  ["慈恩寺", "辽宁", "沈阳市"],
  ["般若寺", "吉林", "长春市"],
  ["地藏寺", "吉林", "长春市"],
  ["观音古刹", "吉林", "吉林市"],
  ["极乐寺", "黑龙江", "哈尔滨市"],
  ["玉佛寺", "上海", undefined, undefined, 31.2, 121.4],
  ["静安寺", "上海"],
  ["龙华寺", "上海"],
  ["沉香阁", "上海"],
  ["圆明讲堂", "上海"],
  ["灵谷寺", "江苏", "南京市", undefined, 32.1, 118.8],
  ["栖霞寺", "江苏", "南京市"],
  ["寒山寺", "江苏", "苏州市", undefined, 31.3, 120.6],
  ["西园戒幢寺", "江苏", "苏州市"],
  ["灵岩山寺", "江苏", "苏州市"],
  ["金山江天寺", "江苏", "镇江市"],
  ["焦山定慧寺", "江苏", "镇江市"],
  ["天宁寺", "江苏", "常州市"],
  ["虞山兴福寺", "江苏", "常熟县"],
  ["广教寺（大圣寺）", "江苏", "南通市"],
  ["大明寺", "江苏", "扬州市"],
  ["高旻寺", "江苏", "邗江县"],
  ["隆昌寺", "江苏", "句容县"],
  ["灵隐寺", "浙江", "杭州市", "灵隐寺"],
  ["净慈寺", "浙江", "杭州市"],
  ["七塔寺", "浙江", "宁波市"],
  ["天童寺", "浙江", "鄞县"],
  ["阿育王寺", "浙江", "鄞县"],
  ["大佛寺", "浙江", "新昌县"],
  ["普济寺", "浙江", "普陀山", "普陀山"],
  ["法雨寺", "浙江", "普陀山", "普陀山"],
  ["慧济寺", "浙江", "普陀山", "普陀山"],
  ["国清寺（包括智者塔院）", "浙江", "天台县"],
  ["高明寺", "浙江", "天台县"],
  ["方广寺", "浙江", "天台县"],
  ["江心寺", "浙江", "温州市"],
  ["明教寺", "安徽", "合肥市"],
  ["迎江寺", "安徽", "安庆市"],
  ["乾元禅寺", "安徽", "潜山县"],
  ["琅琊寺", "安徽", "滁县"],
  ["广济寺", "安徽", "芜湖市"],
  ["化城寺", "安徽", "九华山", "九华山"],
  ["肉身殿", "安徽", "九华山", "九华山"],
  ["百岁宫", "安徽", "九华山", "九华山"],
  ["甘露寺", "安徽", "九华山", "九华山"],
  ["祗园寺", "安徽", "九华山", "九华山"],
  ["天台寺", "安徽", "九华山", "九华山"],
  ["旃檀林", "安徽", "九华山", "九华山"],
  ["慧居寺", "安徽", "九华山", "九华山"],
  ["上禅堂", "安徽", "九华山", "九华山"],
  ["涌泉寺", "福建", "福州市", undefined, 26.1, 119.3],
  ["西禅寺", "福建", "福州市"],
  ["林阳寺", "福建", "福州市"],
  ["地藏寺", "福建", "福州市"],
  ["雪峰崇圣寺", "福建", "闽侯县"],
  ["南普陀寺", "福建", "厦门市"],
  ["广化寺", "福建", "莆田县"],
  ["囊山慈寿寺", "福建", "莆田县"],
  ["光孝寺", "福建", "莆田县"],
  ["万福寺", "福建", "福清县"],
  ["开元寺", "福建", "泉州市"],
  ["龙山寺", "福建", "晋江县"],
  ["南山寺", "福建", "漳州市"],
  ["支提华严寺", "福建", "宁德县"],
  ["能仁寺", "江西", "九江市"],
  ["东林寺", "江西", "九江市"],
  ["真如寺", "江西", "永修县"],
  ["青原山净居寺", "江西", "吉安市"],
  ["千佛山兴国禅寺", "山东", "济南市"],
  ["湛山寺", "山东", "青岛市"],
  ["白马寺", "河南", "洛阳市", undefined, 34.7, 112.5],
  ["少林寺", "河南", "登封县"],
  ["归元寺", "湖北", "武汉市", undefined, 30.6, 114.3],
  ["宝通寺", "湖北", "武汉市"],
  ["五祖寺", "湖北", "黄梅县"],
  ["玉泉寺", "湖北", "当阳县"],
  ["岳麓山寺", "湖南", "长沙市"],
  ["开福寺", "湖南", "长沙市"],
  ["祝圣寺", "湖南", "南岳"],
  ["福严寺", "湖南", "南岳"],
  ["南台寺", "湖南", "南岳"],
  ["上封寺", "湖南", "南岳"],
  ["六榕寺", "广东", "广州市", undefined, 23.1, 113.3],
  ["南华寺", "广东", "曲江县"],
  ["云门寺", "广东", "乳源县"],
  ["庆云寺", "广东", "肇庆市"],
  ["灵山寺", "广东", "潮阳县"],
  ["开元寺", "广东", "潮州"],
  ["洗石庵", "广西", "桂平县"],
  ["昭觉寺", "四川", "成都市", undefined, 30.7, 104.1],
  ["文殊院", "四川", "成都市"],
  ["宝光寺", "四川", "新都县"],
  ["乌尤寺", "四川", "乐山县"],
  ["罗汉寺", "四川", "重庆市"],
  ["慈云寺", "四川", "重庆市"],
  ["双桂堂", "四川", "梁平县"],
  ["报国寺", "四川", "峨眉山", "峨眉山"],
  ["万年寺", "四川", "峨眉山", "峨眉山"],
  ["洪椿坪", "四川", "峨眉山", "峨眉山"],
  ["洗象池", "四川", "峨眉山", "峨眉山"],
  ["金顶", "四川", "峨眉山", "峨眉山"],
  ["宏福寺", "贵州", "贵阳市"],
  ["黔明寺", "贵州", "贵阳市"],
  ["圆通寺", "云南", "昆明市", undefined, 25.0, 102.7],
  ["筇竹寺", "云南", "昆明市"],
  ["华亭寺", "云南", "昆明市"],
  ["祝圣寺", "云南", "鸡足山"],
  ["铜瓦殿", "云南", "鸡足山"],
  ["大慈恩寺", "陕西", "西安市", undefined, 34.2, 108.9],
  ["大兴善寺", "陕西", "西安市"],
  ["卧龙寺", "陕西", "西安市"],
  ["广仁寺", "陕西", "西安市"],
  ["兴教寺", "陕西", "长安县"],
  ["香积寺", "陕西", "长安县"],
  ["净业寺", "陕西", "长安县"],
  ["草堂寺", "陕西", "户县"],
  ["海宝塔寺", "宁夏", "银川市"],
];

const DAOIST: Seed[] = [
  ["白云观", "北京"],
  ["太清宫", "辽宁", "沈阳市"],
  ["千山无量观", "辽宁", "鞍山市"],
  ["茅山道院", "江苏", "句容县"],
  ["抱朴道院", "浙江", "杭州市"],
  ["龙虎山天师府", "江西", "贵溪县"],
  ["崂山太清宫", "山东", "青岛市"],
  ["泰山碧霞祠", "山东", "泰安县"],
  ["嵩山中岳庙", "河南", "登封县"],
  ["长春观", "湖北", "武汉市"],
  ["紫霄宫", "湖北", "武当山"],
  ["太和宫（包括金顶）", "湖北", "武当山"],
  ["罗浮山冲虚古观", "广东", "博罗县"],
  ["青羊宫", "四川", "成都市"],
  ["常道观（包括天师洞）", "四川", "青城山"],
  ["祖师殿", "四川", "青城山"],
  ["八仙宫", "陕西", "西安市"],
  ["楼观台", "陕西", "周至县"],
  ["玉泉院", "陕西", "华山"],
  ["镇岳宫", "陕西", "华山"],
  ["东道院", "陕西", "华山"],
];

function toRecords(rows: Seed[], tradition: Tradition): TempleRecord[] {
  return rows.map((row, index) => {
    const [name, province, locality, showcase, lat, lng] = row;
    return {
      id: `${tradition === "佛教" ? "b" : "d"}-${province}-${index + 1}`,
      name,
      province,
      locality,
      tradition,
      source: TEMPLE_SOURCE,
      showcase,
      lat,
      lng,
      coordLevel: lat !== undefined && lng !== undefined ? "city" : undefined,
    };
  });
}

export const temples: TempleRecord[] = [...toRecords(BUDDHIST, "佛教"), ...toRecords(DAOIST, "道教")];

export function templeCount(): number {
  return temples.length;
}

export function provinceLabel(province: string, locale: "en" | "zh"): string {
  if (locale === "zh") return province;
  return PROVINCE_EN[province] ?? province;
}

export function provinces(): string[] {
  return [...new Set(temples.map((item) => item.province))];
}

export function plottedTemples(): TempleRecord[] {
  return temples.filter((item) => item.lat !== undefined && item.lng !== undefined);
}

export function filterTemples(input: { province?: string; q?: string }): TempleRecord[] {
  const province = input.province?.trim() ?? "";
  const q = input.q?.trim().toLowerCase() ?? "";
  return temples.filter((item) => {
    if (province && item.province !== province) return false;
    if (!q) return true;
    const haystack = `${item.name} ${item.locality ?? ""} ${item.province}`.toLowerCase();
    return haystack.includes(q);
  });
}
