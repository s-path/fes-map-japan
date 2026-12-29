// 「県別」「月別」「形式別」「アーティスト別」の一覧ページ用のデータ。すべて data/ のフェス情報から作る。

import { FESTS, type Fest } from "@/data/fests";
import { creditNames, LINEUPS } from "@/data/lineups";
import { PREF_CODE } from "./hotels";

const PREF_FULL: Record<string, string> = { 北海道: "北海道", 東京: "東京都", 京都: "京都府", 大阪: "大阪府" };
export const prefFull = (p: string) => PREF_FULL[p] ?? `${p}県`;

// ---- 県別
export const PREFS = [...new Set(FESTS.map((f) => f.pref))].map((pref) => ({
  pref,
  slug: PREF_CODE[pref],
  fests: FESTS.filter((f) => f.pref === pref),
}));
export const prefSlug = (pref: string) => PREF_CODE[pref];
export const getPref = (slug: string) => PREFS.find((p) => p.slug === slug);

// ---- 月別（日程が分かっていればその月、なければ「例年◯月」の月）
export function festMonths(f: Fest): number[] {
  const fromDates = f.dates.map((d) => Number(d.slice(5, 7)));
  const fromPeriod = [...f.period.matchAll(/(\d+)月/g)].map((m) => Number(m[1]));
  return [...new Set([...fromDates, ...fromPeriod])].sort((a, b) => a - b);
}
export const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)
  .map((month) => ({ month, fests: FESTS.filter((f) => festMonths(f).includes(month)) }))
  .filter((m) => m.fests.length > 0);
export const getMonth = (m: string) => MONTHS.find((x) => String(x.month) === m);

// ---- 形式別
export const TYPES = [
  {
    slug: "outdoor",
    label: "野外フェス",
    match: "野外",
    lead: "屋外の会場で開かれるロックフェスです。日差しと雨の両方に備えて出かけましょう。",
  },
  {
    slug: "camp",
    label: "キャンプができるフェス",
    match: "キャンプ",
    lead: "会場にキャンプサイトがあり、テントに泊まりながら楽しめるロックフェスです。キャンプ券やテントを張れる場所のルールは、各フェスの公式サイトで確認してください。",
  },
  {
    slug: "indoor",
    label: "屋内フェス",
    match: "屋内",
    lead: "アリーナや展示場など、屋内の会場で開かれるロックフェスです。天気に左右されにくく、初めてでも参加しやすい形式です。",
  },
].map((t) => ({ ...t, fests: FESTS.filter((f) => f.format.includes(t.match)) }));
export const getType = (slug: string) => TYPES.find((t) => t.slug === slug);
export const typesOf = (f: Fest) => TYPES.filter((t) => f.format.includes(t.match));

// ---- アーティスト別（出演者を載せているフェスの分だけ）
export const artistSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "");

export type ArtistEntry = { name: string; slug: string; shows: { fest: Fest; year: number; days: string[] }[] };

export const ARTISTS: ArtistEntry[] = (() => {
  const map = new Map<string, ArtistEntry>();
  for (const [slug, lineups] of Object.entries(LINEUPS)) {
    const fest = FESTS.find((f) => f.slug === slug);
    if (!fest) continue;
    for (const l of lineups) {
      const byArtist = new Map<string, string[]>();
      for (const d of l.days) {
        for (const a of d.artists.flatMap(creditNames))
          byArtist.set(a, [...(byArtist.get(a) ?? []), ...(d.day ? [d.day] : [])]);
      }
      for (const [name, days] of byArtist) {
        const key = artistSlug(name);
        if (!key) continue;
        const e = map.get(key) ?? { name, slug: key, shows: [] };
        e.shows.push({ fest, year: l.year, days });
        map.set(key, e);
      }
    }
  }
  return [...map.values()].sort((a, b) => b.shows.length - a.shows.length || a.name.localeCompare(b.name, "ja"));
})();
export const getArtist = (slug: string) => ARTISTS.find((a) => a.slug === slug);

// ---- 日程が近いフェス（1年の中での並び順）
function dayOfYear(f: Fest): number {
  const d = f.dates.toSorted().at(-1);
  if (d) return Number(d.slice(5, 7)) * 31 + Number(d.slice(8, 10));
  return (festMonths(f)[0] ?? 12) * 31 + 15;
}
export function nearbyInCalendar(f: Fest, count = 4): Fest[] {
  const me = dayOfYear(f);
  return FESTS.filter((x) => x.slug !== f.slug)
    .map((x) => ({ x, diff: Math.min(Math.abs(dayOfYear(x) - me), 372 - Math.abs(dayOfYear(x) - me)) }))
    .sort((a, b) => a.diff - b.diff)
    .slice(0, count)
    .map((v) => v.x);
}
