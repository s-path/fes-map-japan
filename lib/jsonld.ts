// 構造化データ（JSON-LD）。Google にフェスの日程・会場を伝え、検索結果のイベント欄に出やすくする。

import { type Fest, toRuns } from "@/data/fests";
import { SITE_NAME, SITE_URL } from "./site";

const PREF_FULL: Record<string, string> = { 北海道: "北海道", 東京: "東京都", 京都: "京都府", 大阪: "大阪府" };
const prefName = (p: string) => PREF_FULL[p] ?? `${p}県`;

/** 連続する開催日ごとに1つのイベントにする（例：ROCK IN JAPAN の2週末は2件） */
export function festEventsJsonLd(f: Fest, description: string) {
  const url = `${SITE_URL}/fes/${f.slug}`;
  return toRuns(f.dates).map((run) => ({
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: `${f.name} ${run[0].slice(0, 4)}`,
    startDate: run[0],
    endDate: run[run.length - 1],
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: f.venue,
      address: { "@type": "PostalAddress", addressRegion: prefName(f.pref), addressCountry: "JP" },
    },
    image: [`${url}/opengraph-image`],
    description,
    url,
    ...(f.url ? { sameAs: f.url } : {}),
  }));
}

export function breadcrumbJsonLd(f: Fest) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: f.name, item: `${SITE_URL}/fes/${f.slug}` },
    ],
  };
}

/** <script type="application/ld+json"> に入れる文字列（</script> で閉じられないよう < をエスケープ） */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
