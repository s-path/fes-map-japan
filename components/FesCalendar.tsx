"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FESTS, type Fest, shiftDay, toRuns } from "@/data/fests";

type YM = { y: number; m: number }; // m は 1〜12

const WEEK = ["日", "月", "火", "水", "木", "金", "土"];
const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;
const addMonth = ({ y, m }: YM, diff: number): YM => {
  const t = y * 12 + (m - 1) + diff;
  return { y: Math.floor(t / 12), m: (t % 12) + 1 };
};

/** 日本時間の今日 */
function todayJst() {
  const s = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
  const [y, m] = s.split("-").map(Number);
  return { y, m, key: s };
}

const EV_COLORS = ["bg-ev-blue text-brand", "bg-ev-pink text-ev-pink-ink"];
const DOT_COLORS = ["bg-brand", "bg-accent"];

export function FesCalendar() {
  const [today, setToday] = useState<string | null>(null);
  const [start, setStart] = useState<YM>({ y: 2026, m: 12 });

  useEffect(() => {
    const t = todayJst();
    setToday(t.key);
    setStart({ y: t.y, m: t.m });
  }, []);

  const navBtn =
    "size-10 cursor-pointer rounded-full bg-white text-lg font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5";

  return (
    <div>
      <div className="mb-5 flex items-center gap-2">
        <button type="button" className={navBtn} onClick={() => setStart((s) => addMonth(s, -1))} aria-label="前の月">
          ‹
        </button>
        <button type="button" className={navBtn} onClick={() => setStart((s) => addMonth(s, 1))} aria-label="次の月">
          ›
        </button>
        <button
          type="button"
          className="bg-line text-ink cursor-pointer rounded-full px-[18px] py-[9px] text-sm font-bold"
          onClick={() => {
            const t = todayJst();
            setStart({ y: t.y, m: t.m });
          }}
        >
          今日
        </button>
      </div>
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <Month ym={start} today={today} />
        <div className="hidden lg:block">
          <Month ym={addMonth(start, 1)} today={today} />
        </div>
      </div>
    </div>
  );
}

function Month({ ym, today }: { ym: YM; today: string | null }) {
  const { y, m } = ym;
  const prefix = `${y}-${pad(m)}-`;
  const firstIn = (f: Fest) => f.dates.find((d) => d.startsWith(prefix)) ?? "";
  const fests = FESTS.filter((f) => firstIn(f) !== "").sort((a, b) => firstIn(a).localeCompare(firstIn(b)));
  const colorIdx = (f: Fest) => fests.indexOf(f) % 2;

  const firstDow = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (number | null)[] = [
    ...Array<null>(firstDow).fill(null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);

  return (
    <div className="shadow-soft rounded-[18px] bg-white px-2.5 pt-[18px] pb-3 sm:rounded-3xl sm:px-7 sm:pt-7 sm:pb-5">
      <div className="mb-[18px] flex items-baseline gap-2.5">
        <span className="font-en text-accent text-[15px] font-extrabold">{y}年</span>
        <span className="font-en text-ink text-[28px] leading-none font-black tracking-tight sm:text-[34px]">
          {m}月
        </span>
        <span className="text-muted ml-auto text-[13px] font-bold">{fests.length}フェス</span>
      </div>
      <div className="text-muted grid grid-cols-7 pb-2 text-center text-xs font-bold">
        {WEEK.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((d, i) => {
          const cellKey = d === null ? `blank-${i}` : toKey(y, m, d);
          if (d === null) return <div key={cellKey} className="border-surface min-h-16 border-t sm:min-h-[84px]" />;
          const dow = i % 7;
          const isToday = today === cellKey;
          const numColor = isToday
            ? "bg-accent text-white font-extrabold"
            : dow === 0
              ? "text-accent"
              : dow === 6
                ? "text-brand"
                : "text-ink";
          return (
            <div
              key={cellKey}
              className="border-line flex min-h-16 min-w-0 flex-col gap-[3px] border-t pt-1.5 pb-1 sm:min-h-[84px]"
            >
              <span
                className={`font-en grid size-[26px] place-items-center self-center rounded-full text-sm font-semibold sm:size-[30px] sm:text-base ${numColor}`}
              >
                {d}
              </span>
              {fests
                .filter((f) => f.dates.includes(cellKey))
                .map((f) => {
                  // 日程が途中で途切れるフェス（例：9/12・13と9/19〜21）は、まとまりごとに帯の端を丸める
                  const first = !f.dates.includes(shiftDay(cellKey, -1));
                  const last = !f.dates.includes(shiftDay(cellKey, 1));
                  const showName = first || dow === 0 || d === 1;
                  return (
                    <Link
                      key={f.slug}
                      href={`/fes/${f.slug}`}
                      title={f.name}
                      className={`font-en -mx-px block overflow-hidden px-[3px] py-px text-[9px] leading-normal font-bold whitespace-nowrap no-underline hover:brightness-95 sm:px-1.5 sm:text-[11px] ${EV_COLORS[colorIdx(f)]} ${first ? "ml-[3px] rounded-l-[5px]" : ""} ${last ? "mr-[3px] rounded-r-[5px]" : ""}`}
                    >
                      {showName ? f.name : " "}
                    </Link>
                  );
                })}
            </div>
          );
        })}
      </div>
      <div className="border-line mt-3.5 flex flex-col border-t">
        {fests.length === 0 && <span className="text-muted px-1 py-3 text-sm">この月の掲載フェスはまだありません</span>}
        {fests.map((f) => {
          const span = toRuns(f.dates.filter((d) => d.startsWith(prefix)))
            .map((run) => {
              const a = Number(run[0].slice(8));
              const z = Number(run[run.length - 1].slice(8));
              return run.length > 1 ? `${m}/${a}–${z}` : `${m}/${a}`;
            })
            .join("・");
          return (
            <Link
              key={f.slug}
              href={`/fes/${f.slug}`}
              className="border-surface grid grid-cols-[10px_1fr] items-center gap-x-3 border-b px-1 py-3 no-underline sm:grid-cols-[10px_1fr_auto]"
            >
              <span className={`size-2.5 rounded-full ${DOT_COLORS[colorIdx(f)]}`} />
              <span className="font-en text-ink text-[15px] font-extrabold">{f.name}</span>
              <span className="text-muted col-start-2 text-[13px] sm:col-start-auto">
                {span}・{f.venue}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
