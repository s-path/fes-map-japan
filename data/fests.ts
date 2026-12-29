// 掲載フェスのデータ
// dates は分かっている開催日（YYYY-MM-DD）。未確定のフェスは空配列。

export type Region = "北海道" | "東北" | "関東" | "中部" | "近畿" | "中国・四国" | "九州・沖縄";

export type Fest = {
  slug: string;
  name: string;
  pref: string;
  region: Region;
  period: string;
  venue: string;
  format: string;
  size: "大" | "中" | "小";
  dates: string[];
  url?: string;
  note?: string;
  /** 公式の告知を読めず、未発表と言い切れないフェス（タイトルに「未発表」と出さない） */
  unconfirmed?: true;
};

/** 掲載情報を最後に公式サイトなどで確認した日（週1回の確認で更新する） */
export const LAST_CHECKED = "2026-12-28";

export const REGIONS: Region[] = ["北海道", "東北", "関東", "中部", "近畿", "中国・四国", "九州・沖縄"];

/** 開始日〜終了日を日付の配列にする */
function range(start: string, end?: string): string[] {
  const out: string[] = [];
  const d = new Date(`${start}T00:00:00Z`);
  const last = new Date(`${end ?? start}T00:00:00Z`);
  while (d <= last) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}

export const FESTS: Fest[] = [
  {
    slug: "rising-sun",
    name: "RISING SUN ROCK FESTIVAL",
    pref: "北海道",
    region: "北海道",
    period: "8月中旬",
    venue: "石狩湾新港樽川ふ頭横 野外特設ステージ",
    format: "野外・キャンプ",
    size: "大",
    dates: [...range("2026-08-14", "2026-08-15"), ...range("2027-08-13", "2027-08-14")],
    url: "https://rsr.wess.co.jp/",
    note: "オールナイト開催",
  },
  {
    slug: "join-alive",
    name: "JOIN ALIVE",
    pref: "北海道",
    region: "北海道",
    period: "7月中旬",
    venue: "いわみざわ公園（キタオン＆北海道グリーンランド）",
    format: "野外",
    size: "大",
    dates: [...range("2026-07-18", "2026-07-19"), ...range("2027-07-17", "2027-07-18")],
    url: "http://www.joinalive.jp/",
  },
  {
    slug: "oga-namahage",
    name: "OGA NAMAHAGE ROCK FESTIVAL",
    pref: "秋田",
    region: "東北",
    period: "7月下旬",
    venue: "男鹿 船川港特設ステージ",
    format: "野外",
    size: "中",
    dates: range("2026-07-24", "2026-07-26"),
  },
  {
    slug: "ishigaki",
    name: "いしがきMUSIC FESTIVAL",
    pref: "岩手",
    region: "東北",
    period: "9月",
    venue: "盛岡城跡公園ほか街なか9会場",
    format: "野外＋街なか",
    size: "中",
    dates: range("2026-09-19"),
    url: "https://www.ishigaki-fes.jp/",
    note: "城跡公園会場のみ有料",
  },
  {
    slug: "kesen-rock",
    name: "KESEN ROCK FESTIVAL",
    pref: "岩手",
    region: "東北",
    period: "7月中旬",
    venue: "大船渡 夢海公園",
    format: "野外",
    size: "中",
    dates: range("2026-07-18", "2026-07-19"),
    url: "https://kesenrockfes.com/",
  },
  {
    slug: "arabaki",
    name: "ARABAKI ROCK FEST.",
    pref: "宮城",
    region: "東北",
    period: "4月下旬",
    venue: "みちのく公園北地区 エコキャンプみちのく",
    format: "野外・キャンプ",
    size: "大",
    dates: [...range("2026-04-25", "2026-04-26"), ...range("2027-04-24", "2027-04-25")],
    url: "https://arabaki.com/",
  },
  {
    slug: "september-jam",
    name: "September JAM",
    pref: "福島",
    region: "東北",
    period: "9月",
    venue: "猪苗代スキー場ミネロ",
    format: "野外",
    size: "大",
    dates: range("2026-09-21", "2026-09-22"),
    url: "https://www.septemberjam.com/",
    note: "風とロック芋煮会×オハラ☆ブレイク",
  },
  {
    slug: "ona-fes",
    name: "ONA FES",
    pref: "福島",
    region: "東北",
    period: "8月下旬",
    venue: "いわき 三崎公園野外音楽堂",
    format: "野外",
    size: "中",
    dates: range("2026-08-29", "2026-08-30"),
    unconfirmed: true,
  },
  {
    slug: "live-azuma",
    name: "LIVE AZUMA",
    pref: "福島",
    region: "東北",
    period: "10月中旬",
    venue: "あづま総合運動公園・福島あづま球場",
    format: "野外",
    size: "大",
    dates: [...range("2026-10-17", "2026-10-18"), ...range("2027-10-16", "2027-10-17")],
    url: "https://liveazuma.jp/",
  },
  {
    slug: "luckyfes",
    name: "LuckyFes",
    pref: "茨城",
    region: "関東",
    period: "8月上旬",
    venue: "国営ひたち海浜公園",
    format: "野外",
    size: "大",
    dates: [
      ...range("2026-08-08", "2026-08-11"),
      ...range("2027-07-31", "2027-08-01"),
      ...range("2027-08-07", "2027-08-08"),
    ],
    url: "https://luckyfes.com/",
  },
  {
    slug: "beriten",
    name: "ベリテンライブ",
    pref: "栃木",
    region: "関東",
    period: "9月上旬",
    venue: "真岡 井頭公園 運動広場",
    format: "野外",
    size: "中",
    dates: range("2026-09-05", "2026-09-06"),
    note: "RADIO BERRY主催",
  },
  {
    slug: "takasaki",
    name: "TAKASAKI CITY ROCK FES.",
    pref: "群馬",
    region: "関東",
    period: "6月下旬",
    venue: "Gメッセ群馬・高崎芸術劇場・高崎アリーナ",
    format: "屋内",
    size: "中",
    dates: range("2026-06-27", "2026-06-28"),
  },
  {
    slug: "gfest",
    name: "GFEST.",
    pref: "群馬",
    region: "関東",
    period: "10月",
    venue: "Gメッセ群馬",
    format: "屋内",
    size: "中",
    dates: range("2026-10-10", "2026-10-11"),
    url: "https://event.spaceshower.jp/gfest/",
  },
  {
    slug: "domannaka",
    name: "DOMANNAKA",
    pref: "群馬",
    region: "関東",
    period: "3月下旬",
    venue: "碓氷峠の森公園（峠の湯）",
    format: "野外",
    size: "中",
    dates: range("2027-03-20"),
    url: "https://dom-annaka.jp/",
    note: "安中市民が中心の実行委員会が2026年に始めたフェス。2027年が2回目",
  },
  {
    slug: "viva-la-rock",
    name: "VIVA LA ROCK",
    pref: "埼玉",
    region: "関東",
    period: "5月（GW）",
    venue: "GMOアリーナさいたま",
    format: "屋内",
    size: "大",
    dates: [...range("2026-05-03", "2026-05-06"), ...range("2027-05-02", "2027-05-05")],
    url: "https://vivalarock.jp/",
    note: "2026年は埼玉スタジアム2002公園の野外で開催し、2027年はGMOアリーナさいたまに戻ります",
  },
  {
    slug: "rock-in-japan",
    name: "ROCK IN JAPAN FESTIVAL",
    pref: "千葉",
    region: "関東",
    period: "9月",
    venue: "千葉市蘇我スポーツ公園",
    format: "野外",
    size: "大",
    dates: [
      ...range("2026-09-12", "2026-09-13"),
      ...range("2026-09-19", "2026-09-21"),
      ...range("2027-09-11", "2027-09-12"),
      ...range("2027-09-18", "2027-09-20"),
    ],
    url: "https://rijfes.jp/",
  },
  {
    slug: "summer-sonic-tokyo",
    name: "SUMMER SONIC 東京",
    pref: "千葉",
    region: "関東",
    period: "8月中旬",
    venue: "ZOZOマリンスタジアム＆幕張メッセ",
    format: "野外＋屋内",
    size: "大",
    dates: [...range("2026-08-14", "2026-08-16"), ...range("2027-08-21", "2027-08-22")],
    url: "https://www.summersonic.com/",
  },
  {
    slug: "countdown-japan",
    name: "COUNTDOWN JAPAN",
    pref: "千葉",
    region: "関東",
    period: "12月下旬",
    venue: "幕張メッセ",
    format: "屋内",
    size: "大",
    dates: [...range("2026-12-26", "2026-12-27"), ...range("2026-12-29", "2026-12-31")],
    url: "https://countdownjapan.jp/",
  },
  {
    slug: "japan-jam",
    name: "JAPAN JAM",
    pref: "千葉",
    region: "関東",
    period: "5月（GW）",
    venue: "千葉市蘇我スポーツ公園",
    format: "野外",
    size: "大",
    dates: [...range("2026-05-02", "2026-05-05"), ...range("2027-05-01", "2027-05-04")],
    url: "https://japanjam.jp/",
  },
  {
    slug: "kishidan-banpaku",
    name: "氣志團万博",
    pref: "千葉",
    region: "関東",
    period: "11月上旬",
    venue: "幕張メッセ",
    format: "屋内",
    size: "大",
    dates: range("2026-11-07", "2026-11-08"),
    url: "http://www.kishidanbanpaku.com/",
  },
  {
    slug: "air-jam",
    name: "AIR JAM",
    pref: "千葉",
    region: "関東",
    period: "不定期",
    venue: "ZOZOマリンスタジアム",
    format: "野外",
    size: "大",
    dates: range("2026-11-07"),
    url: "https://www.airjam.jp/",
    note: "Hi-STANDARD主催",
  },
  {
    slug: "hype-like-it",
    name: "Hype Like it!",
    pref: "千葉",
    region: "関東",
    period: "1月下旬",
    venue: "幕張メッセ国際展示場1〜3ホール",
    format: "屋内",
    size: "大",
    dates: range("2027-01-23", "2027-01-24"),
    url: "https://xhl-music.com/feature/hypelikeit",
  },
  {
    slug: "bukurock",
    name: "ブクロック!フェスティバル 幕張",
    pref: "千葉",
    region: "関東",
    period: "2月",
    venue: "幕張メッセ国際展示場1〜3ホール",
    format: "屋内",
    size: "大",
    dates: range("2027-02-11"),
    url: "https://ldandk.com/bukurock/",
    note: "池袋のライブハウス Adm から始まったフェス。幕張メッセでは初開催",
  },
  {
    slug: "tsutarock",
    name: "ツタロックフェス",
    pref: "千葉",
    region: "関東",
    period: "3月下旬",
    venue: "幕張メッセ国際展示場1〜4ホール",
    format: "屋内",
    size: "大",
    dates: range("2027-03-20", "2027-03-21"),
    url: "https://cemusiccreative.com/tsutarock2027",
  },
  {
    slug: "rockin-on-sonic",
    name: "rockin'on sonic",
    pref: "東京",
    region: "関東",
    period: "1月上旬",
    venue: "SGCホール有明",
    format: "屋内",
    size: "中",
    dates: [...range("2026-01-04"), ...range("2027-01-09", "2027-01-10")],
    url: "https://rockinonsonic.com/",
    note: "洋楽フェス。2026年は幕張メッセで1日開催",
  },
  {
    slug: "talking-rock",
    name: "Talking Rock! FES.",
    pref: "神奈川",
    region: "関東",
    period: "7月中旬",
    venue: "横浜アリーナ＋新横浜NEW SIDE BEACH!!",
    format: "屋内",
    size: "中",
    dates: range("2026-07-11", "2026-07-12"),
  },
  {
    slug: "fuji-rock",
    name: "FUJI ROCK FESTIVAL",
    pref: "新潟",
    region: "中部",
    period: "7月下旬",
    venue: "苗場スキー場",
    format: "野外・キャンプ",
    size: "大",
    dates: [...range("2026-07-24", "2026-07-26"), ...range("2027-07-23", "2027-07-25")],
    url: "https://www.fujirockfestival.com/",
  },
  {
    slug: "sweet-love-shower",
    name: "SWEET LOVE SHOWER",
    pref: "山梨",
    region: "中部",
    period: "8月下旬",
    venue: "山中湖交流プラザ きらら",
    format: "野外",
    size: "大",
    dates: range("2026-08-28", "2026-08-30"),
    url: "https://2026.sweetloveshower.com/",
  },
  {
    slug: "wild-wood",
    name: "中津川 WILD WOOD",
    pref: "岐阜",
    region: "中部",
    period: "9月中旬",
    venue: "中津川公園内特設ステージ",
    format: "野外・キャンプ",
    size: "大",
    dates: range("2026-09-19", "2026-09-20"),
    url: "https://nakatsugawawildwood.com/",
  },
  {
    slug: "blare-fest",
    name: "BLARE FEST.",
    pref: "愛知",
    region: "中部",
    period: "2月（不定期）",
    venue: "ポートメッセなごや",
    format: "屋内",
    size: "大",
    dates: range("2026-02-07", "2026-02-08"),
    url: "https://blarefest.com/",
    note: "coldrain主催。不定期開催",
  },
  {
    slug: "rumble-jag",
    name: "RUMBLE×JAG",
    pref: "愛知",
    region: "中部",
    period: "3月中旬",
    venue: "Aichi Sky Expo 展示ホールA",
    format: "屋内",
    size: "大",
    dates: range("2027-03-13", "2027-03-14"),
    url: "https://rumble-jag.jp/",
  },
  {
    slug: "fest-inazuma",
    name: "FEST. INAZUMA",
    pref: "滋賀",
    region: "近畿",
    period: "9月中旬",
    venue: "草津市 烏丸半島芝生広場",
    format: "野外",
    size: "大",
    dates: range("2026-09-19", "2026-09-21"),
    url: "https://fest-inazuma.com/",
    note: "旧イナズマロック フェス",
  },
  {
    slug: "kyoto-daisakusen",
    name: "京都大作戦",
    pref: "京都",
    region: "近畿",
    period: "7月上旬",
    venue: "山城総合運動公園 太陽が丘特設野外ステージ",
    format: "野外",
    size: "大",
    dates: [
      ...range("2026-07-04", "2026-07-05"),
      ...range("2027-07-03", "2027-07-04"),
      ...range("2027-07-10", "2027-07-11"),
    ],
    url: "https://kyoto-daisakusen.kyoto/",
    note: "10-FEET主催",
  },
  {
    slug: "osaka-gigantic",
    name: "OSAKA GIGANTIC MUSIC FESTIVAL",
    pref: "大阪",
    region: "近畿",
    period: "7月下旬〜8月上旬",
    venue: "舞洲スポーツアイランド",
    format: "野外",
    size: "大",
    dates: [...range("2026-07-25", "2026-07-26"), ...range("2026-08-01", "2026-08-02")],
  },
  {
    slug: "rush-ball",
    name: "RUSH BALL",
    pref: "大阪",
    region: "近畿",
    period: "8月下旬",
    venue: "泉大津フェニックス",
    format: "野外",
    size: "大",
    dates: range("2026-08-29", "2026-08-30"),
    url: "https://www.rushball.com/",
  },
  {
    slug: "summer-sonic-osaka",
    name: "SUMMER SONIC 大阪",
    pref: "大阪",
    region: "近畿",
    period: "8月中旬",
    venue: "万博記念公園",
    format: "野外",
    size: "大",
    dates: [...range("2026-08-14", "2026-08-16"), ...range("2027-08-21", "2027-08-22")],
    url: "https://www.summersonic.com/",
  },
  {
    slug: "coming-kobe",
    name: "COMING KOBE",
    pref: "兵庫",
    region: "近畿",
    period: "5月",
    venue: "神戸メリケンパーク",
    format: "野外",
    size: "中",
    dates: [...range("2026-05-10"), ...range("2027-05-09")],
    url: "https://comingkobe.com/",
    note: "2026年は入場無料のチャリティーとして開催。2027年は有料の優先入場券が発売されています",
  },
  {
    slug: "mega-vegas",
    name: "MEGA VEGAS",
    pref: "兵庫",
    region: "近畿",
    period: "3月下旬",
    venue: "神戸ワールド記念ホール",
    format: "屋内",
    size: "中",
    dates: range("2027-03-20", "2027-03-21"),
    url: "https://megavegas.jp/",
    note: "Fear, and Loathing in Las Vegas が主催し、2日間とも出演",
  },
  {
    slug: "eight-ball",
    name: "EIGHT BALL FESTIVAL",
    pref: "岡山",
    region: "中国・四国",
    period: "3月下旬",
    venue: "コンベックス岡山",
    format: "屋内",
    size: "中",
    dates: range("2027-03-27", "2027-03-28"),
    url: "https://eightballfestival.jp/",
  },
  {
    slug: "wild-bunch",
    name: "WILD BUNCH FEST.",
    pref: "山口",
    region: "中国・四国",
    period: "8月下旬",
    venue: "山口きらら博記念公園",
    format: "野外・キャンプ",
    size: "大",
    dates: range("2026-08-21", "2026-08-23"),
    url: "https://wildbunchfest.jp/",
  },
  {
    slug: "monster-bash",
    name: "MONSTER baSH",
    pref: "香川",
    region: "中国・四国",
    period: "8月下旬",
    venue: "国営讃岐まんのう公園",
    format: "野外",
    size: "大",
    dates: range("2026-08-22", "2026-08-23"),
    url: "https://www.monsterbash.jp/",
  },
  {
    slug: "fukuoka-music-fes",
    name: "FUKUOKA MUSIC FES.",
    pref: "福岡",
    region: "九州・沖縄",
    period: "1月下旬",
    venue: "みずほPayPayドーム福岡",
    format: "屋内",
    size: "大",
    dates: range("2027-01-30", "2027-01-31"),
    url: "https://fukuokamusic-fes.com/2027/index.html",
    note: "アイドルも出る混合フェス。通称は福フェス",
  },
  {
    slug: "number-shot",
    name: "NUMBER SHOT",
    pref: "福岡",
    region: "九州・沖縄",
    period: "8月上旬",
    venue: "みずほPayPayドーム福岡＋地行浜ビーチ",
    format: "屋内＋野外",
    size: "大",
    dates: range("2026-08-01", "2026-08-02"),
    url: "https://numbershot.jp/",
  },
  {
    slug: "triangle",
    name: "TRIANGLE",
    pref: "福岡",
    region: "九州・沖縄",
    period: "4月下旬",
    venue: "シーサイドももち海浜公園 地行浜ビーチ",
    format: "野外",
    size: "中",
    dates: [...range("2026-04-25", "2026-04-26"), ...range("2027-04-24", "2027-04-25")],
  },
  {
    slug: "sky-jamboree",
    name: "Sky Jamboree",
    pref: "長崎",
    region: "九州・沖縄",
    period: "8月下旬",
    venue: "稲佐山公園野外ステージ",
    format: "野外",
    size: "中",
    dates: range("2026-08-22"),
    url: "http://www.skyj.jp/",
  },
  {
    slug: "blaze-up-nagasaki",
    name: "BLAZE UP NAGASAKI",
    pref: "長崎",
    region: "九州・沖縄",
    period: "12月上旬",
    venue: "出島メッセ長崎",
    format: "屋内",
    size: "中",
    dates: [...range("2026-12-05", "2026-12-06"), ...range("2027-12-04", "2027-12-05")],
    note: "SHANK主催",
  },
  {
    slug: "1chance",
    name: "1CHANCE FESTIVAL",
    pref: "熊本",
    region: "九州・沖縄",
    period: "9月下旬",
    venue: "熊本県農業公園カントリーパーク",
    format: "野外",
    size: "大",
    dates: range("2026-09-26", "2026-09-27"),
    url: "https://1chancefes.com/",
    note: "WANIMA主催",
  },
];

/** トップの「大型フェス」に並べる順 */
export const BIG_FEST_SLUGS = [
  "fuji-rock",
  "rock-in-japan",
  "summer-sonic-tokyo",
  "rising-sun",
  "arabaki",
  "kyoto-daisakusen",
  "viva-la-rock",
  "monster-bash",
];

export function getFest(slug: string): Fest | undefined {
  return FESTS.find((f) => f.slug === slug);
}

/** 日付を指定した日数ずらす（YYYY-MM-DD） */
export function shiftDay(date: string, diff: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + diff);
  return d.toISOString().slice(0, 10);
}

/** 日付の配列を、連続する日ごとのまとまりに分ける（例：9/12・13 と 9/19〜21） */
export function toRuns(dates: string[]): string[][] {
  const runs: string[][] = [];
  for (const d of [...dates].sort()) {
    const last = runs.at(-1);
    if (last && shiftDay(last[last.length - 1], 1) === d) last.push(d);
    else runs.push([d]);
  }
  return runs;
}

const DOW = ["日", "月", "火", "水", "木", "金", "土"];
const dowOf = (date: string) => DOW[new Date(`${date}T00:00:00Z`).getUTCDay()];

/** 「1月7日（木）」 */
export function formatMonthDay(date: string, withDow = true): string {
  return `${Number(date.slice(5, 7))}月${Number(date.slice(8, 10))}日${withDow ? `（${dowOf(date)}）` : ""}`;
}

/** date から見て target が何日後か（同じ日なら 0） */
export function daysBetween(date: string, target: string): number {
  return Math.round((Date.parse(`${target}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) / 86400000);
}

/**
 * ある年の開催日を「2026年7月24日〜26日」「2026年9月12日〜13日、19日〜21日」の形にする。
 * withDow を付けると「2027年7月17日（土）〜18日（日）」のように曜日も入れる
 */
export function formatYearDates(dates: string[], y: string, withDow = false): string {
  const w = (date: string) => (withDow ? `（${dowOf(date)}）` : "");
  let prevMonth = 0;
  return toRuns(dates.filter((d) => d.startsWith(y)))
    .map((run, i) => {
      const first = run[0];
      const last = run[run.length - 1];
      const [, m, d] = first.split("-").map(Number);
      const [, lm, ld] = last.split("-").map(Number);
      const head = (i === 0 ? `${y}年${m}月${d}日` : m === prevMonth ? `${d}日` : `${m}月${d}日`) + w(first);
      const tail = run.length === 1 ? "" : `〜${lm === m ? "" : `${lm}月`}${ld}日${w(last)}`;
      prevMonth = lm;
      return head + tail;
    })
    .join("、");
}

/**
 * 紹介文に使う開催時期。過去の開催日が載っているか、日程が未発表なら「例年7月下旬」、
 * これから開く年の日程しか載っていないフェスは、毎年と言い切らずに「2027年3月20日」とする
 */
export function heldWhen(f: Fest, today: string): string {
  const n = nextEdition(f.dates, today);
  return n.status === "scheduled" && pastYears(f.dates, today).length === 0
    ? formatYearDates(n.dates, n.year)
    : `例年${f.period}`;
}

/** 開催日を年ごとに「2026年7月24日〜26日」「2026年9月12日〜13日、19日〜21日」の形にする（新しい年が先） */
export function formatDatesByYear(f: Fest): string[] {
  const years = [...new Set(f.dates.map((d) => d.slice(0, 4)))].sort().reverse();
  return years.map((y) => formatYearDates(f.dates, y));
}

/** 開催日を「2027/7/17–18」「2027/7/3–4・10–11」の短い形にする（カードや一覧用） */
export function formatShortDates(dates: string[]): string {
  let prevMonth = 0;
  return toRuns(dates)
    .map((run, i) => {
      const [y, m, d] = run[0].split("-").map(Number);
      const [, lm, ld] = run[run.length - 1].split("-").map(Number);
      const head = i === 0 ? `${y}/${m}/${d}` : m === prevMonth ? `${d}` : `${m}/${d}`;
      const tail = run.length === 1 ? "" : `–${lm === m ? "" : `${lm}/`}${ld}`;
      prevMonth = lm;
      return head + tail;
    })
    .join("・");
}

/**
 * 今日から見た「次回」の開催。
 * 今日以降の開催日がある年をまるごと次回とする（2週末に分かれるフェスの1週目が終わっていても、その年が次回）。
 * 今日以降の日程がなければ未発表（tba）。
 */
export type NextEdition =
  | {
      status: "scheduled";
      year: string;
      /** 次回の年の開催日すべて */
      dates: string[];
      /** 次に来る開催日まであと何日か（開催日当日は 0） */
      daysUntil: number;
    }
  | { status: "tba" };

export function nextEdition(dates: string[], today: string): NextEdition {
  const next = dates.filter((d) => d >= today).sort()[0];
  if (!next) return { status: "tba" };
  const year = next.slice(0, 4);
  return {
    status: "scheduled",
    year,
    dates: dates.filter((d) => d.startsWith(year)).sort(),
    daysUntil: daysBetween(today, next),
  };
}

/** 次回の日程が未発表のとき、発表を待っている年（毎年は開かれないフェスは undefined） */
export function waitingYear(f: Fest, today: string): string | undefined {
  if (
    f.unconfirmed ||
    f.dates.length === 0 ||
    f.period.includes("不定期") ||
    nextEdition(f.dates, today).status === "scheduled"
  )
    return;
  const last = Number(f.dates.toSorted()[f.dates.length - 1].slice(0, 4));
  return String(Math.max(last + 1, Number(today.slice(0, 4))));
}

/** 「本日開催」「あと12日」 */
export function countdownLabel(daysUntil: number): string {
  return daysUntil === 0 ? "本日開催" : `あと${daysUntil}日`;
}

/** 今日より前に終わった年（新しい年が先） */
export function pastYears(dates: string[], today: string): string[] {
  const years = [...new Set(dates.map((d) => d.slice(0, 4)))].sort().reverse();
  return years.filter((y) => dates.filter((d) => d.startsWith(y)).every((d) => d < today));
}

/** 開催日を1行の文字列にする（複数年あるときは「／」でつなぐ） */
export function formatDates(f: Fest): string {
  if (f.dates.length === 0) return `例年${f.period}（日程未発表）`;
  return formatDatesByYear(f).join(" ／ ");
}
