// チケットの料金と受付期間。公式サイトで確認できたものだけを載せる（確認できないフェスは書かない）。
// 受付が終わったものは、表示の側で自動で「受付終了」になる。新しい受付が発表されたら sales の先頭に足す。

export type Sale = {
  name: string;
  /** 公式に書かれているときだけ入れる */
  method?: "先着" | "抽選";
  /** 受付開始日（YYYY-MM-DD） */
  start: string;
  /** 受付の締め切り（YYYY-MM-DD）。公式に締め切りがなければ省略 */
  end?: string;
  /** 締め切りの時刻。省略したら 23:59 */
  endTime?: string;
  note?: string;
};

export type Tickets = {
  year: string;
  prices: string[];
  sales: Sale[];
  /** 公式に予告されている次の受付。until（YYYY-MM-DD）を過ぎたら出さない */
  next?: { text: string; until: string };
  /** 公式のチケット案内のページ */
  source: string;
  /** 公式サイトで確認した日 */
  checkedAt: string;
};

export const TICKETS: Record<string, Tickets> = {
  arabaki: {
    year: "2027",
    prices: [
      "1日券 15,000円",
      "2日通し券 27,000円",
      "キャンプサイト券 4,000円（別に入場券が必要）",
      "15歳以下は無料（保護者同伴）",
    ],
    sales: [{ name: "オフィシャルサイト2次先行", method: "先着", start: "2026-12-25", end: "2027-01-07" }],
    source: "https://arabaki.com/ticket/",
    checkedAt: "2026-12-29",
  },
  triangle: {
    year: "2027",
    prices: [
      "1日券 一般10,000円・小中高生8,000円（1ドリンク込み）",
      "2日通し券 一般19,000円・小中高生15,000円（2ドリンク込み）",
    ],
    sales: [{ name: "オフィシャル3次先行", start: "2026-12-18", end: "2027-01-17" }],
    source: "https://triangle-official.jp/fukuoka/tickets/",
    checkedAt: "2026-12-29",
  },
  "japan-jam": {
    year: "2027",
    prices: ["1日券 14,000円", "2日セット券 26,000円", "3日セット券 35,000円", "4日セット券 42,000円"],
    sales: [{ name: "第1次抽選先行", method: "抽選", start: "2026-12-18", end: "2026-12-21" }],
    next: { text: "第2次抽選先行は、2027年1月下旬に受付の予定です。", until: "2027-01-31" },
    source: "https://japanjam.jp/2027/ticket/",
    checkedAt: "2026-12-28",
  },
  "viva-la-rock": {
    year: "2027",
    prices: ["1日券 13,000円", "2日券 24,000円（続いた2日間）", "4日通し券 42,000円"],
    sales: [
      {
        name: "第1次先行",
        method: "先着",
        start: "2026-12-11",
        end: "2027-01-14",
        note: "申し込みは公式アプリだけ",
      },
    ],
    source: "https://vivalarock.jp/2027/ticket/",
    checkedAt: "2026-12-28",
  },
  "coming-kobe": {
    year: "2027",
    prices: ["グッズ付入場券 6,500円", "神戸応援パック付入場券 20,000円", "日帰り温泉やモーニング、宿泊が付く券もあり"],
    sales: [
      {
        name: "優先入場券の1次受付",
        method: "先着",
        start: "2026-12-18",
        end: "2027-01-18",
        note: "ローソンチケットで受付",
      },
    ],
    source: "https://comingkobe.com/",
    checkedAt: "2026-12-29",
  },
  "kyoto-daisakusen": {
    year: "2027",
    prices: [
      "1日券 12,100円（小学生6,050円）",
      "前2日・後2日の各通し券 24,200円（小学生12,100円）",
      "未就学児は大人1人につき1人まで無料",
    ],
    sales: [
      {
        name: "オフィシャル1次受付",
        method: "抽選",
        start: "2026-12-12",
        end: "2027-01-04",
        note: "ローソンWEB会員（無料）の登録が必要",
      },
    ],
    source: "https://kyoto-daisakusen.kyoto/27/ticket/",
    checkedAt: "2026-12-29",
  },
  "live-azuma": {
    year: "2027",
    prices: ["1日券 一般12,500円・中高生6,900円", "2日通し券 一般22,500円・中高生12,000円"],
    sales: [{ name: "最速「福テレ割」", method: "抽選", start: "2026-12-15", end: "2027-01-31" }],
    source: "https://liveazuma.jp/news/2026/12/11/8306/",
    checkedAt: "2026-12-29",
  },
  "rockin-on-sonic": {
    year: "2027",
    prices: ["1日券 スタンディング19,500円・指定席23,000円", "2日通し券 スタンディング37,000円・指定席43,500円"],
    sales: [
      {
        name: "一般発売",
        start: "2026-10-10",
        note: "スタンディングと指定席を組み合わせる「日替わり通し券」は完売",
      },
    ],
    source: "https://rockinonsonic.com/tickets",
    checkedAt: "2026-12-29",
  },
  "hype-like-it": {
    year: "2027",
    prices: ["1日券 11,000円（21歳以下 8,800円・こども 3,300円）", "2日通し券は売り切れ"],
    sales: [{ name: "一般発売", start: "2026-11-21" }],
    source: "https://xhl-music.com/feature/hypelikeit",
    checkedAt: "2026-12-29",
  },
  "fukuoka-music-fes": {
    year: "2027",
    prices: [
      "スタンダードシート 10,800円（2日通し 21,000円）",
      "ゆったりシート 12,800円",
      "カウンター付きシート 13,800円",
      "ボックスファイブシート 1人14,000円（5枚セット）",
      "ダイヤモンドシート 25,000円",
    ],
    sales: [
      {
        name: "一般発売",
        start: "2026-12-26",
        note: "前方スタンディングエリアの抽選に申し込めるのは、1月11日（月）までに買った人だけ",
      },
    ],
    source: "https://fukuokamusic-fes.com/2027/index.html#tickets",
    checkedAt: "2026-12-29",
  },
  bukurock: {
    year: "2027",
    prices: ["一般 11,000円", "22歳以下 9,500円", "6歳未満は無料（保護者同伴）"],
    sales: [{ name: "一般発売", start: "2026-11-14" }],
    source: "https://ldandk.com/bukurock/#ticket",
    checkedAt: "2026-12-29",
  },
  "rumble-jag": {
    year: "2027",
    prices: ["1日券 11,000円（グッズ付き 13,000円）", "2日券 20,000円（グッズ付き 22,000円）"],
    sales: [{ name: "オフィシャル最終先行", method: "抽選", start: "2026-12-18", end: "2027-01-11" }],
    source: "https://rumble-jag.jp/ticket",
    checkedAt: "2026-12-29",
  },
  tsutarock: {
    year: "2027",
    prices: ["1日券 一般12,500円・18歳以下9,500円", "2日券 一般22,000円・18歳以下17,000円"],
    sales: [{ name: "オフィシャル2次先行", method: "抽選", start: "2026-12-25", end: "2027-01-04" }],
    source: "https://cemusiccreative.com/tsutarock2027",
    checkedAt: "2026-12-29",
  },
  "mega-vegas": {
    year: "2027",
    prices: ["1日券 11,500円", "2日券 22,000円", "VIP席 1日28,000円・2日54,000円"],
    sales: [{ name: "公式WEB先行 第4次", method: "抽選", start: "2026-12-20", end: "2027-01-03" }],
    source: "https://megavegas.jp/",
    checkedAt: "2026-12-29",
  },
  domannaka: {
    year: "2027",
    prices: [
      "入場券（通行手形） 8,000円",
      "小学生以下は保護者1人につき1人まで無料",
      "トロッコ乗車券 片道1,500円（別売り）",
    ],
    sales: [
      {
        name: "一般販売",
        start: "2026-12-27",
        end: "2027-03-16",
        endTime: "18:00",
        note: "イープラスの締め切りです。チケットぴあとローソンチケットは3月11日（木）まで。枚数限定",
      },
    ],
    source: "https://dom-annaka.jp/ticket/",
    checkedAt: "2026-12-29",
  },
  "eight-ball": {
    year: "2027",
    prices: ["1日券 9,500円", "2日通し券 17,500円"],
    sales: [{ name: "オフィシャル先行", method: "先着", start: "2026-12-11", end: "2027-02-01" }],
    source: "https://eightballfestival.jp/tickets/",
    checkedAt: "2026-12-29",
  },
};

export type SaleState = "open" | "soon" | "closed";

/** 今日（日本時間）から見た受付の状態 */
export function saleState(s: Sale, today: string): SaleState {
  if (s.end && s.end < today) return "closed";
  return s.start > today ? "soon" : "open";
}

/** 次の受付の予告（時期を過ぎたものは出さない） */
export const nextSale = (t: Tickets, today: string) => (t.next && t.next.until >= today ? t.next.text : undefined);

/** 開催が終わった年のチケットは出さない */
export function currentTickets(slug: string, dates: string[], today: string): Tickets | undefined {
  const t = TICKETS[slug];
  return t && dates.some((d) => d.startsWith(t.year) && d >= today) ? t : undefined;
}
