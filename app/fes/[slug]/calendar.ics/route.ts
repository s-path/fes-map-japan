// フェスの開催日をカレンダーアプリ（iPhone・Outlook など）に入れるための .ics ファイル

import { FESTS, getFest, shiftDay, toRuns } from "@/data/fests";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => FESTS.map((f) => ({ slug: f.slug }));

const compact = (d: string) => d.replaceAll("-", "");
/** ICS の文字列では , ; \ と改行をエスケープする */
const esc = (s: string) =>
  s
    .replace(/\\/g, "\\\\")
    .replace(/[,;]/g, (m) => `\\${m}`)
    .replace(/\r?\n/g, "\\n");

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const f = getFest((await params).slug);
  if (!f) return new Response("Not found", { status: 404 });
  // 日程が分かっている最新の年の開催をすべて入れる
  const year = f.dates.toSorted().at(-1)?.slice(0, 4);
  const runs = year ? toRuns(f.dates.filter((d) => d.startsWith(year))) : [];
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//FES MAP JAPAN//JA",
    "CALSCALE:GREGORIAN",
    ...runs.flatMap((run) => [
      "BEGIN:VEVENT",
      `UID:${f.slug}-${run[0]}@fes-map-japan.com`,
      `DTSTAMP:${compact(run[0])}T000000Z`,
      `DTSTART;VALUE=DATE:${compact(run[0])}`,
      `DTEND;VALUE=DATE:${compact(shiftDay(run[run.length - 1], 1))}`,
      `SUMMARY:${esc(`${f.name} ${run[0].slice(0, 4)}`)}`,
      `LOCATION:${esc(`${f.venue}（${f.pref}）`)}`,
      `URL:${SITE_URL}/fes/${f.slug}`,
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];
  return new Response(`${lines.join("\r\n")}\r\n`, {
    headers: { "content-type": "text/calendar; charset=utf-8" },
  });
}
