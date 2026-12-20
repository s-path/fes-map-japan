"use client";

import { nextEdition, shiftDay, toRuns } from "@/data/fests";
import { useToday } from "./NextDate";

const BTN =
  "inline-block rounded-full bg-surface px-4 py-2 text-sm font-bold text-brand no-underline transition hover:-translate-y-0.5";
const compact = (d: string) => d.replaceAll("-", "");

/** 次回の開催を自分のカレンダーに入れるボタン（日程が未発表のときは出さない） */
export function AddToCalendar({
  slug,
  name,
  venue,
  dates,
  today: initial,
}: {
  slug: string;
  name: string;
  venue: string;
  dates: string[];
  today: string;
}) {
  const today = useToday(initial);
  const n = nextEdition(dates, today);
  if (n.status !== "scheduled") return null;
  const run = toRuns(n.dates).find((r) => r[r.length - 1] >= today) ?? toRuns(n.dates)[0];
  const g = new URL("https://calendar.google.com/calendar/render");
  g.searchParams.set("action", "TEMPLATE");
  g.searchParams.set("text", `${name} ${n.year}`);
  // 終日の予定は、終了日の翌日を指定する
  g.searchParams.set("dates", `${compact(run[0])}/${compact(shiftDay(run[run.length - 1], 1))}`);
  g.searchParams.set("location", venue);
  g.searchParams.set("details", `https://fes-map-japan.com/fes/${slug}`);
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <a className={BTN} href={g.toString()} target="_blank" rel="noopener noreferrer">
        Googleカレンダーに追加 ↗
      </a>
      <a className={BTN} href={`/fes/${slug}/calendar.ics`} download={`${slug}.ics`}>
        カレンダーに追加（.ics）
      </a>
    </div>
  );
}
