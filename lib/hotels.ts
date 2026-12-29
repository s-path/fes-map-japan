// 楽天トラベルのAPIで、フェス会場の近くの宿を探す（スキー場サイト SNOWLINE と同じ仕組み）。
// 必要な環境変数（Vercel に設定）：
//   RAKUTEN_APP_ID        … 楽天ウェブサービスのアプリID
//   RAKUTEN_ACCESS_KEY    … アクセスキー（pk_ で始まる）
//   RAKUTEN_AFFILIATE_ID  … 楽天アフィリエイトID（付けるとリンクがアフィリエイトURLになる）
//   RAKUTEN_ORIGIN        … アプリに登録したサイトURL（省略時はサイトのURL）
// どれかが欠けていたり、APIが失敗したりしたときは空の配列を返し、詳細ページは地図で探すリンクだけになる。

import type { Fest } from "@/data/fests";
import { SITE_URL } from "./site";

const ENDPOINT = "https://openapi.rakuten.co.jp/engine/api/Travel/KeywordHotelSearch/20260731";

/** 楽天トラベルの地区コード（都道府県） */
export const PREF_CODE: Record<string, string> = {
  北海道: "hokkaido",
  秋田: "akita",
  岩手: "iwate",
  宮城: "miyagi",
  福島: "fukushima",
  茨城: "ibaraki",
  栃木: "tochigi",
  群馬: "gunma",
  埼玉: "saitama",
  千葉: "chiba",
  東京: "tokyo",
  神奈川: "kanagawa",
  新潟: "niigata",
  山梨: "yamanashi",
  岐阜: "gifu",
  愛知: "aichi",
  滋賀: "shiga",
  京都: "kyoto",
  大阪: "osaka",
  兵庫: "hyogo",
  岡山: "okayama",
  山口: "yamaguchi",
  香川: "kagawa",
  福岡: "fukuoka",
  長崎: "nagasaki",
  熊本: "kumamoto",
};

/** フェスごとの宿の探し方（宿の名前や紹介文に入っていそうな地名） */
const HOTEL_KEYWORD: Record<string, string> = {
  "rising-sun": "札幌",
  "join-alive": "岩見沢",
  "oga-namahage": "男鹿",
  ishigaki: "盛岡",
  "kesen-rock": "大船渡",
  arabaki: "仙台",
  "september-jam": "猪苗代",
  "ona-fes": "いわき",
  "live-azuma": "福島駅",
  luckyfes: "ひたちなか",
  beriten: "真岡",
  takasaki: "高崎",
  gfest: "高崎",
  "viva-la-rock": "さいたま新都心",
  "rock-in-japan": "蘇我",
  "summer-sonic-tokyo": "幕張",
  "countdown-japan": "幕張",
  "japan-jam": "蘇我",
  "kishidan-banpaku": "幕張",
  "air-jam": "幕張",
  "rockin-on-sonic": "有明",
  "talking-rock": "新横浜",
  "fuji-rock": "苗場",
  "sweet-love-shower": "山中湖",
  "wild-wood": "中津川",
  "blare-fest": "名古屋",
  "fest-inazuma": "草津",
  "kyoto-daisakusen": "宇治",
  "osaka-gigantic": "ユニバーサル",
  "rush-ball": "泉大津",
  "summer-sonic-osaka": "千里",
  "coming-kobe": "三宮",
  "wild-bunch": "新山口",
  "monster-bash": "琴平",
  "number-shot": "博多",
  triangle: "博多",
  "sky-jamboree": "長崎",
  "blaze-up-nagasaki": "長崎駅",
  "1chance": "熊本",
  "hype-like-it": "幕張",
  bukurock: "幕張",
  tsutarock: "幕張",
  domannaka: "安中",
  "rumble-jag": "常滑",
  "mega-vegas": "三宮",
  "eight-ball": "岡山駅",
  "fukuoka-music-fes": "博多",
};

export type Hotel = {
  id: number;
  name: string;
  url: string;
  minCharge?: number;
  reviewAverage?: number;
  reviewCount?: number;
  thumbnail?: string;
  access?: string;
};

type BasicInfo = {
  hotelNo?: number;
  hotelName?: string;
  hotelInformationUrl?: string;
  hotelMinCharge?: number | null;
  reviewAverage?: number | null;
  reviewCount?: number | null;
  hotelThumbnailUrl?: string;
  access?: string;
};

/** https の楽天のURLだけを通す（APIの応答をそのままリンクや画像にしないため） */
function safeUrl(raw: string | undefined, hosts: RegExp): string | undefined {
  if (!raw) return undefined;
  try {
    const u = new URL(raw.replace(/^http:/, "https:"));
    return u.protocol === "https:" && hosts.test(u.hostname) ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}
const LINK_HOSTS = /(^|\.)rakuten\.co\.jp$/;
const IMAGE_HOSTS = /(^|\.)(rakuten\.co\.jp|r10s\.jp)$/;

/** API の応答（formatVersion=1）から宿の一覧を取り出す */
export function parseHotels(json: unknown): Hotel[] {
  const hotels = (json as { hotels?: { hotel?: { hotelBasicInfo?: BasicInfo }[] }[] })?.hotels;
  if (!Array.isArray(hotels)) return [];
  return hotels.flatMap((h) => {
    const b = h.hotel?.find((x) => x.hotelBasicInfo)?.hotelBasicInfo;
    const url = safeUrl(b?.hotelInformationUrl, LINK_HOSTS);
    if (!b?.hotelNo || !b.hotelName || !url) return [];
    return [
      {
        id: b.hotelNo,
        name: b.hotelName,
        url,
        minCharge: b.hotelMinCharge ?? undefined,
        reviewAverage: b.reviewAverage ?? undefined,
        reviewCount: b.reviewCount ?? undefined,
        thumbnail: safeUrl(b.hotelThumbnailUrl, IMAGE_HOSTS),
        access: b.access,
      },
    ];
  });
}

/** 楽天APIのキーが設定されているか（未設定ならアフィリエイト表記を出さない） */
export function hotelsEnabled() {
  return Boolean(process.env.RAKUTEN_APP_ID && process.env.RAKUTEN_ACCESS_KEY);
}

export async function nearbyHotels(f: Fest, hits = 6): Promise<Hotel[]> {
  const appId = process.env.RAKUTEN_APP_ID;
  const accessKey = process.env.RAKUTEN_ACCESS_KEY;
  const keyword = HOTEL_KEYWORD[f.slug];
  const pref = PREF_CODE[f.pref];
  if (!appId || !accessKey || !keyword || !pref) return [];

  // RAKUTEN_API_ENDPOINT はローカルでの動作確認用（通常は設定しない）
  const url = new URL(process.env.RAKUTEN_API_ENDPOINT ?? ENDPOINT);
  url.searchParams.set("applicationId", appId);
  url.searchParams.set("keyword", keyword);
  url.searchParams.set("middleClassCode", pref);
  url.searchParams.set("hits", String(hits));
  url.searchParams.set("responseType", "small");
  url.searchParams.set("datumType", "1");
  const affiliateId = process.env.RAKUTEN_AFFILIATE_ID;
  if (affiliateId) url.searchParams.set("affiliateId", affiliateId);

  try {
    const res = await fetch(url, {
      headers: {
        accessKey,
        // 「Webアプリケーション」で登録したアプリは、登録したサイトURLを Origin で確認する
        Origin: process.env.RAKUTEN_ORIGIN ?? SITE_URL,
      },
      // 宿の情報は1日1回の更新で十分。APIの呼び出し回数も抑える
      next: { revalidate: 86400 },
    });
    if (!res.ok) {
      console.warn(`[rakuten] ${f.slug}: HTTP ${res.status}`);
      return [];
    }
    return parseHotels(await res.json());
  } catch (e) {
    console.warn(`[rakuten] ${f.slug}:`, e);
    return [];
  }
}
