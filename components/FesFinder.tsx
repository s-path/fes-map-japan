"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatYearDates, nextEdition } from "@/data/fests";
import { enFont } from "@/lib/fonts";
import { useToday } from "./NextDate";

export type FinderItem = {
  slug: string;
  name: string;
  pref: string;
  region: string;
  format: string;
  size: "大" | "中" | "小";
  months: number[];
  /** 分かっている開催日すべて（YYYY-MM-DD） */
  allDates: string[];
  /** 例年の開催時期（「7月中旬」） */
  period: string;
  /** 次回が未発表のときの並び順（1月1日からの日数。日程が分かっている最新の年で計算） */
  order: number;
};

type Style = "野外" | "キャンプ" | "屋内";
const STYLES: Style[] = ["野外", "キャンプ", "屋内"];
/** 最初に出す件数（スマホで縦に長くなりすぎないように） */
const INITIAL = 9;
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const SIZES: { v: FinderItem["size"]; label: string }[] = [
  { v: "大", label: "大型" },
  { v: "中", label: "中規模" },
  { v: "小", label: "小規模" },
];

const matchStyle = (format: string, s: Style) => (s === "キャンプ" ? format.includes("キャンプ") : format.includes(s));

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-bold transition ${
        on ? "bg-brand shadow-btn text-white" : "text-body shadow-soft hover:text-brand bg-white"
      }`}
    >
      {children}
    </button>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
      <span className="text-muted w-14 shrink-0 pt-1.5 text-xs font-black tracking-[0.08em]">{label}</span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

/** 月・形式・地方・規模でフェスを絞り込む。条件は同じ行の中では「どれか」、行どうしは「すべて」で絞る */
export function FesFinder({
  items,
  regions,
  today: initial,
}: {
  items: FinderItem[];
  regions: string[];
  today: string;
}) {
  const today = useToday(initial);
  const [months, setMonths] = useState<number[]>([]);
  const [styles, setStyles] = useState<Style[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [sizes, setSizes] = useState<FinderItem["size"][]>([]);
  const [showAll, setShowAll] = useState(false);

  // 次回の日程が決まっているフェスを開催が近い順に、その後に未発表のフェスを例年の時期順に並べる
  const result = useMemo(
    () =>
      items
        .map((f) => {
          const n = nextEdition(f.allDates, today);
          return n.status === "scheduled"
            ? { ...f, next: n.dates[0], dates: `次回 ${formatYearDates(n.dates, n.year)}` }
            : { ...f, next: "", dates: `次回未発表（例年${f.period}）` };
        })
        .filter(
          (f) =>
            (months.length === 0 || f.months.some((m) => months.includes(m))) &&
            (styles.length === 0 || styles.some((s) => matchStyle(f.format, s))) &&
            (areas.length === 0 || areas.includes(f.region)) &&
            (sizes.length === 0 || sizes.includes(f.size)),
        )
        .sort((a, b) =>
          a.next && b.next ? a.next.localeCompare(b.next) : a.next ? -1 : b.next ? 1 : a.order - b.order,
        ),
    [items, months, styles, areas, sizes, today],
  );
  const filtered = months.length + styles.length + areas.length + sizes.length > 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="shadow-soft flex flex-col gap-4 rounded-[22px] bg-white/70 p-5 sm:p-6">
        <Row label="開催月">
          {MONTHS.map((m) => (
            <Chip key={m} on={months.includes(m)} onClick={() => setMonths(toggle(months, m))}>
              {m}月
            </Chip>
          ))}
        </Row>
        <Row label="形式">
          {STYLES.map((s) => (
            <Chip key={s} on={styles.includes(s)} onClick={() => setStyles(toggle(styles, s))}>
              {s === "キャンプ" ? "キャンプあり" : s}
            </Chip>
          ))}
        </Row>
        <Row label="地方">
          {regions.map((r) => (
            <Chip key={r} on={areas.includes(r)} onClick={() => setAreas(toggle(areas, r))}>
              {r}
            </Chip>
          ))}
        </Row>
        <Row label="規模">
          {SIZES.map((s) => (
            <Chip key={s.v} on={sizes.includes(s.v)} onClick={() => setSizes(toggle(sizes, s.v))}>
              {s.label}
            </Chip>
          ))}
        </Row>
        <div className="border-line flex items-center justify-between gap-3 border-t pt-4">
          <p className="m-0 text-sm font-bold" aria-live="polite">
            <span className="font-en text-brand text-2xl font-black">{result.length}</span> フェス
          </p>
          {filtered && (
            <button
              type="button"
              className="text-muted hover:text-brand cursor-pointer text-sm font-bold underline underline-offset-2"
              onClick={() => {
                setMonths([]);
                setStyles([]);
                setAreas([]);
                setSizes([]);
              }}
            >
              条件をクリア
            </button>
          )}
        </div>
      </div>

      {result.length === 0 ? (
        <p className="text-muted m-0 text-center text-sm font-bold">
          条件に合うフェスがありません。条件を減らしてみてください。
        </p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {(showAll ? result : result.slice(0, INITIAL)).map((f) => (
            <li key={f.slug}>
              <Link
                href={`/fes/${f.slug}`}
                className="shadow-soft hover:shadow-lift flex h-full flex-col gap-1.5 rounded-2xl bg-white px-4 py-3.5 no-underline transition hover:-translate-y-0.5"
              >
                <span className="text-muted flex items-center justify-between gap-2 text-xs font-bold">
                  {f.region === f.pref ? f.pref : `${f.region}・${f.pref}`}
                  <span className="bg-surface text-body rounded-full px-2 py-0.5 text-[11px]">{f.format}</span>
                </span>
                <span className={`${enFont(f.name)} text-ink text-[15px] leading-snug font-extrabold`}>{f.name}</span>
                <span className="text-body text-[13px]">{f.dates}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {!showAll && result.length > INITIAL && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="text-brand shadow-soft hover:shadow-lift mx-auto cursor-pointer rounded-full bg-white px-6 py-2.5 text-sm font-black transition"
        >
          すべて表示（{result.length}フェス）
        </button>
      )}
    </div>
  );
}
