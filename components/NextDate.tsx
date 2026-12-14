"use client";

// 「次回」の開催日とカウントダウン。
// ページは事前に作られる（トップはデプロイ時、詳細は1日1回）ので、サーバーで作った日付をまず出し、
// ブラウザで開いたときに今日の日付で計算し直す。

import { useEffect, useState } from "react";
import { countdownLabel, formatShortDates, formatYearDates, nextEdition, pastYears } from "@/data/fests";
import { todayJst } from "@/lib/date";

/** サーバーで作ったときの日付から始めて、表示後にブラウザの今日（日本時間）に合わせる */
export function useToday(initial: string): string {
  const [today, setToday] = useState(initial);
  useEffect(() => setToday(todayJst()), []);
  return today;
}

type Props = { dates: string[]; period: string; today: string };

/** カウントダウンのバッジ（「あと215日」「本日開催」「次回日程 未発表」） */
export function CountdownBadge({
  dates,
  today: initial,
  className = "",
}: Omit<Props, "period"> & { className?: string }) {
  const today = useToday(initial);
  const n = nextEdition(dates, today);
  const live = n.status === "scheduled" && n.daysUntil === 0;
  return (
    <span
      className={`rounded-full px-3 py-1 text-[13px] font-black ${live ? "bg-accent text-white" : "text-brand bg-white"} ${className}`}
    >
      {n.status === "scheduled" ? countdownLabel(n.daysUntil) : "次回日程 未発表"}
    </span>
  );
}

/** 詳細ページの「次回の開催日」。次回を曜日つきで大きく出し、終わった年は小さく添える */
export function NextDateFact({ dates, period, today: initial }: Props) {
  const today = useToday(initial);
  const n = nextEdition(dates, today);
  const past = pastYears(dates, today);
  return (
    <>
      {n.status === "scheduled" ? (
        <span className="block">{formatYearDates(n.dates, n.year, true)}</span>
      ) : (
        <span className="block">未発表（例年{period}）</span>
      )}
      {past.length > 0 && (
        <span className="text-muted mt-1.5 block text-xs font-medium">
          {past.map((y) => (
            <span key={y} className="block">
              {formatYearDates(dates, y)}（終了）
            </span>
          ))}
        </span>
      )}
    </>
  );
}

/**
 * カードや一覧に入れる短い次回日程（「次回 2027/7/17–18」／未発表なら「次回未発表・例年7月中旬」）。
 * compact は狭い一覧用で「2027/7/17–18」／「例年7月中旬」だけにする
 */
export function NextDateShort({
  dates,
  period,
  today: initial,
  countdown = false,
  compact = false,
}: Props & { countdown?: boolean; compact?: boolean }) {
  const today = useToday(initial);
  const n = nextEdition(dates, today);
  if (n.status === "tba") return <>{compact ? period : `次回未発表・例年${period}`}</>;
  return (
    <>
      {compact ? "" : "次回 "}
      {formatShortDates(n.dates)}
      {countdown && (
        <b className={`ml-1.5 font-black ${n.daysUntil === 0 ? "text-accent" : "text-brand"}`}>
          {countdownLabel(n.daysUntil)}
        </b>
      )}
    </>
  );
}
