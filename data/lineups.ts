// 主な出演者（大型フェスと、発表を確認できたフェス。公式発表・報道で確認できたものの一部）。
// 全出演者ではないので、詳細ページでは公式サイトの確認を促す。
// 新しい年の出演者が発表されたら、その年のデータを先頭に追加する（詳細ページは先頭の年を表示する）。

export type Lineup = {
  year: number;
  /** 出演日ごとの主な出演者。日がわからないときは day を省略 */
  days: { day?: string; artists: string[] }[];
  /** 確認に使った発表ページ */
  source: string;
};

export const LINEUPS: Record<string, Lineup[]> = {
  "fuji-rock": [
    {
      year: 2026,
      days: [
        {
          day: "2026-07-24",
          artists: [
            "The xx",
            "ASIAN KUNG-FU GENERATION",
            "Hi-STANDARD",
            "TURNSTILE",
            "Toro Y Moi",
            "Loyle Carner",
            "My Hair is Bad",
          ],
        },
        {
          day: "2026-07-25",
          artists: ["KHRUANGBIN", "藤井 風", "BASEMENT JAXX", "XG", "サニーデイ・サービス", "cero", "Kroi"],
        },
        {
          day: "2026-07-26",
          artists: [
            "MASSIVE ATTACK",
            "平沢進+会人",
            "MITSKI",
            "MOGWAI",
            "AMERICAN FOOTBALL",
            "KNEECAP",
            "never young beach",
          ],
        },
      ],
      source: "https://www.thefirsttimes.jp/?p=768235",
    },
  ],
  "summer-sonic-tokyo": [
    {
      year: 2026,
      days: [
        {
          day: "2026-08-14",
          artists: [
            "THE STROKES",
            "BUMP OF CHICKEN",
            "JENNIE",
            "KASABIAN",
            "FKA TWIGS",
            "マカロニえんぴつ",
            "MAN WITH A MISSION",
          ],
        },
        {
          day: "2026-08-15",
          artists: ["Ado", "DAVID BYRNE", "サカナクション", "ALEX WARREN", "STEVE LACY", "SUEDE", "羊文学"],
        },
        { day: "2026-08-16", artists: ["L'Arc-en-Ciel", "JAMIROQUAI", "BABYMETAL", "LE SSERAFIM"] },
      ],
      source: "https://l-tike.com/order/?gLcode=77777",
    },
  ],
  "rock-in-japan": [
    {
      year: 2026,
      days: [
        {
          day: "2026-09-12",
          artists: [
            "Vaundy",
            "Creepy Nuts",
            "Saucy Dog",
            "サンボマスター",
            "アイナ・ジ・エンド",
            "XG",
            "04 Limited Sazabys",
          ],
        },
        {
          day: "2026-09-13",
          artists: ["BUMP OF CHICKEN", "[Alexandros]", "クリープハイプ", "マカロニえんぴつ", "優里"],
        },
        { day: "2026-09-19", artists: ["Number_i", "KANA-BOON", "超特急", "yama"] },
        {
          day: "2026-09-20",
          artists: ["あいみょん", "sumika", "UVERworld", "東京スカパラダイスオーケストラ", "HANA", "レミオロメン"],
        },
        {
          day: "2026-09-21",
          artists: ["Ado", "マキシマム ザ ホルモン", "SiM", "女王蜂", "ももいろクローバーZ", "櫻坂46"],
        },
      ],
      source: "https://tower.jp/article/news/2026/06/03/tg004",
    },
  ],
  "rising-sun": [
    {
      year: 2026,
      days: [
        {
          day: "2026-08-14",
          artists: [
            "Creepy Nuts",
            "クリープハイプ",
            "Saucy Dog",
            "04 Limited Sazabys",
            "マキシマム ザ ホルモン",
            "ano",
          ],
        },
        {
          day: "2026-08-15",
          artists: [
            "UVERworld",
            "Awich",
            "東京スカパラダイスオーケストラ",
            "coldrain",
            "My Hair is Bad",
            "milet",
            "黒夢",
          ],
        },
      ],
      source: "https://eplus.jp/rsr/",
    },
  ],
  arabaki: [
    {
      year: 2027,
      days: [
        {
          artists: [
            "浅井健一",
            "ACIDMAN 30TH ANNIVERSARY",
            "10-FEET x G-FREAK FACTORY",
            "04 Limited Sazabys",
            "THE BACK HORN",
            "森山直太朗",
            "ヤバイTシャツ屋さん",
          ],
        },
      ],
      source: "https://l-tike.com/concert/arabakirockfest/",
    },
    {
      year: 2026,
      days: [
        {
          artists: [
            "あいみょん",
            "ELLEGARDEN",
            "[Alexandros]",
            "くるり",
            "10-FEET",
            "マキシマム ザ ホルモン",
            "布袋寅泰",
            "T.M.Revolution",
            "SHISHAMO",
            "ストレイテナー",
            "coldrain",
            "東京スカパラダイスオーケストラ",
          ],
        },
      ],
      source: "https://lp.p.pia.jp/event/music/458648/index.html",
    },
  ],
  "kyoto-daisakusen": [
    {
      year: 2026,
      days: [
        {
          day: "2026-07-04",
          artists: [
            "10-FEET",
            "Dragon Ash",
            "くるり",
            "サンボマスター",
            "マカロニえんぴつ",
            "マキシマム ザ ホルモン",
            "ヤバイTシャツ屋さん",
          ],
        },
        {
          day: "2026-07-05",
          artists: [
            "10-FEET",
            "coldrain",
            "THE ORAL CIGARETTES",
            "HEY-SMITH",
            "ROTTENGRAFFTY",
            "ハルカミライ",
            "dustbox",
          ],
        },
      ],
      source: "https://news.livedoor.com/article/detail/31280140/",
    },
  ],
  "viva-la-rock": [
    {
      year: 2027,
      days: [
        {
          artists: ["キタニタツヤ", "10-FEET", "coldrain", "ヤバイTシャツ屋さん", "WurtS", "imase", "礼賛"],
        },
      ],
      source: "https://skream.jp/news/2026/12/viva_la_rock_2027_1st_lineup.php",
    },
    {
      year: 2026,
      days: [
        {
          artists: [
            "ELLEGARDEN",
            "UVERworld",
            "SiM",
            "WANIMA",
            "10-FEET",
            "マキシマム ザ ホルモン",
            "Creepy Nuts",
            "マカロニえんぴつ",
            "SHISHAMO",
            "04 Limited Sazabys",
            "羊文学",
            "Suchmos",
          ],
        },
      ],
      source: "https://realsound.jp/2026/02/post-2299491.html",
    },
  ],
  "monster-bash": [
    {
      year: 2026,
      days: [
        {
          artists: [
            "東京スカパラダイスオーケストラ",
            "UVERworld",
            "ELLEGARDEN",
            "ASIAN KUNG-FU GENERATION",
            "10-FEET",
            "宮本浩次",
            "LiSA",
            "黒夢",
            "クリープハイプ",
            "マカロニえんぴつ",
            "04 Limited Sazabys",
            "ヤバイTシャツ屋さん",
          ],
        },
      ],
      source: "https://natalie.mu/music/news/672181",
    },
  ],
  "kesen-rock": [
    {
      year: 2026,
      days: [
        {
          day: "2026-07-18",
          artists: [
            "OAU",
            "ストレイテナー",
            "Nothing's Carved In Stone",
            "THE BACK HORN",
            "FRONTIER BACKYARD",
            "MONOEYES",
            "LOW IQ 01 & THE RHYTHM MAKERS",
            "locofrank",
          ],
        },
        {
          day: "2026-07-19",
          artists: [
            "ASPARAGUS",
            "JUN SKY WALKER(S)",
            "10-FEET",
            "HAWAIIAN6",
            "the band apart",
            "FUNNY THINK",
            "a flood of circle",
            "BREIMEN",
          ],
        },
      ],
      source: "https://www.livefans.jp/news/pc/63554",
    },
  ],
  "oga-namahage": [
    {
      year: 2026,
      days: [
        {
          artists: [
            "ELLEGARDEN",
            "Dragon Ash",
            "打首獄門同好会",
            "ハルカミライ",
            "ROTTENGRAFFTY",
            "HEY-SMITH",
            "ヤバイTシャツ屋さん",
            "四星球",
            "SHANK",
            "TOTALFAT",
            "G-FREAK FACTORY",
            "かりゆし58",
          ],
        },
      ],
      source: "https://www.livefans.jp/news/pc/63074",
    },
  ],
  "japan-jam": [
    {
      // 第1弾発表（2026年12月17日）の26組。第2弾は2027年1月下旬の予定
      year: 2027,
      days: [
        {
          day: "2027-05-01",
          artists: ["iLiFE!", "CUTIE STREET", "go!go!vanillas", "コレサワ", "MAZZEL", "マルシィ", "MON7A"],
        },
        {
          day: "2027-05-02",
          artists: [
            "SHANK",
            "10-FEET",
            "BEYOOOOONDS",
            "Fear, and Loathing in Las Vegas",
            "BLUE ENCOUNT",
            "ヤバイTシャツ屋さん",
          ],
        },
        {
          day: "2027-05-03",
          artists: ["アイナ・ジ・エンド", "[Alexandros]", "キタニタツヤ", "CLAN QUEEN", "Chevon", "緑黄色社会"],
        },
        {
          day: "2027-05-04",
          artists: [
            "Cloudy",
            "Sunny Girl",
            "SIX LOUNGE",
            "バチカン市国に愛されたい",
            "04 Limited Sazabys",
            "My Hair is Bad",
            "ヤングスキニー",
          ],
        },
      ],
      source: "https://www.musicman.co.jp/artist/757512",
    },
  ],
  "rockin-on-sonic": [
    {
      year: 2027,
      days: [
        { day: "2027-01-09", artists: ["Bloc Party", "Dinosaur Jr.", "Kim Gordon", "Violet Grohl"] },
        { day: "2027-01-10", artists: ["Suede", "Pale Waves", "Kula Shaker", "Dove Ellis"] },
      ],
      source: "https://realsound.jp/2026/09/post-2523918.html",
    },
  ],
  "countdown-japan": [
    {
      year: 2026,
      days: [
        {
          day: "2026-12-26",
          artists: [
            "ヨルシカ",
            "ASIAN KUNG-FU GENERATION",
            "LE SSERAFIM",
            "櫻坂46",
            "Da-iCE",
            "Novelbright",
            "オーイシマサヨシ",
            "CANDY TUNE",
          ],
        },
        {
          day: "2026-12-27",
          artists: ["SUPER BEAVER", "幾田りら", "西野カナ", "ZICO", "ハルカミライ", "四星球", "NEXZ", "IS:SUE"],
        },
        {
          day: "2026-12-29",
          artists: [
            "SiM",
            "稲葉浩志",
            "初音ミク",
            "TK from 凛として時雨",
            "Suchmos",
            "須田景凪",
            "ヒトリエ",
            "秋山黄色",
          ],
        },
        {
          day: "2026-12-30",
          artists: [
            "マカロニえんぴつ",
            "中島健人",
            "ano",
            "ME:I",
            "Little Glee Monster",
            "SILENT SIREN",
            "にしな",
            "Ayumu Imazu",
          ],
        },
        {
          day: "2026-12-31",
          artists: ["クリープハイプ", "なとり", "Paledusk", "Aimer", "女王蜂", "MUCC", "BLUE ENCOUNT", "Kroi"],
        },
      ],
      source: "https://lp.p.pia.jp/article/news/516316/index.html",
    },
  ],
};

/** 共演や記念ステージなど、1組の名前ではない表記を、出演者ごとの名前に分ける */
const CREDITS: Record<string, string[]> = {
  "10-FEET x G-FREAK FACTORY": ["10-FEET", "G-FREAK FACTORY"],
  "ACIDMAN 30TH ANNIVERSARY": ["ACIDMAN"],
};
export const creditNames = (artist: string): string[] => CREDITS[artist] ?? [artist];

export const latestLineup = (slug: string): Lineup | undefined => LINEUPS[slug]?.[0];

/** 出演者の重複を除いた一覧（構造化データや説明文で使う） */
export const lineupArtists = (l: Lineup) => [...new Set(l.days.flatMap((d) => d.artists))];
