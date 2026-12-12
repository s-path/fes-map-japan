"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FESTS, type Fest } from "@/data/fests";

type YM = { y: number; m: number }; // m は 1〜12

const pad = (n: number) => String(n).padStart(2, "0");
const key = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;
const addMonth = ({ y, m }: YM, diff: number): YM => {
  const t = y * 12 + (m - 1) + diff;
  return { y: Math.floor(t / 12), m: (t % 12) + 1 };
};

/** 日本時間の今日 */
function todayJst() {
  const s = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
  const [y, m, d] = s.split("-").map(Number);
  return { y, m, d, key: s };
}

export function FesCalendar() {
  const [today, setToday] = useState<string | null>(null);
  const [start, setStart] = useState<YM>({ y: 2026, m: 12 });

  useEffect(() => {
    const t = todayJst();
    setToday(t.key);
    setStart({ y: t.y, m: t.m });
  }, []);

  const goToday = () => {
    const t = todayJst();
    setStart({ y: t.y, m: t.m });
  };

  return (
    <div>
      <div className="cal-bar">
        <button type="button" className="cal-nav" onClick={() => setStart((s) => addMonth(s, -1))} aria-label="前の月">‹</button>
        <button type="button" className="cal-nav" onClick={() => setStart((s) => addMonth(s, 1))} aria-label="次の月">›</button>
        <button type="button" className="cal-today" onClick={goToday}>今日</button>
      </div>
      <div className="mps">
        <Month ym={start} today={today} />
        <Month ym={addMonth(start, 1)} today={today} />
      </div>
    </div>
  );
}

function Month({ ym, today }: { ym: YM; today: string | null }) {
  const { y, m } = ym;
  const prefix = `${y}-${pad(m)}-`;
  const fests = FESTS.filter((f) => f.dates.some((d) => d.startsWith(prefix))).sort((a, b) => {
    const da = a.dates.find((d) => d.startsWith(prefix))!;
    const db = b.dates.find((d) => d.startsWith(prefix))!;
    return da.localeCompare(db);
  });
  const color = (f: Fest) => `c${fests.indexOf(f) % 2}`;

  const firstDow = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (number | null)[] = [...Array(firstDow).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);

  return (
    <div className="mp">
      <div className="mh">
        <span className="my">{y}年</span>
        <span className="mm">{m}月</span>
        <span className="mc">{fests.length}フェス</span>
      </div>
      <div className="wk">
        {["日", "月", "火", "水", "木", "金", "土"].map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <div className="gr">
        {cells.map((d, i) => {
          if (d === null) return <div key={i} className="cd out" />;
          const k = key(y, m, d);
          const dow = i % 7;
          const numCls = ["num", dow === 0 ? "sun" : dow === 6 ? "sat" : "", today === k ? "today" : ""].join(" ");
          return (
            <div key={i} className="cd">
              <span className={numCls}>{d}</span>
              {fests
                .filter((f) => f.dates.includes(k))
                .map((f) => {
                  const first = f.dates[0] === k;
                  const last = f.dates[f.dates.length - 1] === k;
                  const showName = first || dow === 0 || d === 1;
                  return (
                    <Link key={f.slug} href={`/fes/${f.slug}`} className={`ev ${color(f)}${first ? " first" : ""}${last ? " last" : ""}`} title={f.name}>
                      {showName ? f.name : " "}
                    </Link>
                  );
                })}
            </div>
          );
        })}
      </div>
      <div className="lst">
        {fests.length === 0 && <span className="none">この月の掲載フェスはまだありません</span>}
        {fests.map((f) => {
          const inMonth = f.dates.filter((d) => d.startsWith(prefix)).map((d) => Number(d.slice(8)));
          const span = inMonth.length > 1 ? `${m}/${inMonth[0]}–${inMonth[inMonth.length - 1]}` : `${m}/${inMonth[0]}`;
          return (
            <Link key={f.slug} href={`/fes/${f.slug}`} className="li">
              <span className={`lid ${color(f)}`} />
              <span className="lin">{f.name}</span>
              <span className="liv">
                {span}・{f.venue}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
