"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatYearDates, nextEdition } from "@/data/fests";
import { useToday } from "./NextDate";

export type CompareItem = {
  slug: string;
  name: string;
  pref: string;
  region: string;
  venue: string;
  format: string;
  size: string;
  period: string;
  dates: string[];
  access?: string;
  artists: string[];
  features: string[];
};

const MAX = 3;

/** フェスを最大3つ選んで並べて比べる。選んだフェスは URL（?f=a,b）に残る */
export function CompareTable({ items, today: initial }: { items: CompareItem[]; today: string }) {
  const today = useToday(initial);
  const [picked, setPicked] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get("f") ?? "";
    setPicked(
      f
        .split(",")
        .filter((s) => items.some((i) => i.slug === s))
        .slice(0, MAX),
    );
    setReady(true);
  }, [items]);
  useEffect(() => {
    if (!ready) return;
    const qs = picked.length ? `?f=${picked.join(",")}` : "";
    window.history.replaceState(null, "", `${window.location.pathname}${qs}`);
  }, [picked, ready]);

  const cols = picked.map((s) => items.find((i) => i.slug === s)).filter((x): x is CompareItem => Boolean(x));
  const rows: { label: string; value: (f: CompareItem) => React.ReactNode }[] = [
    {
      label: "次回の開催日",
      value: (f) => {
        const n = nextEdition(f.dates, today);
        return n.status === "scheduled" ? formatYearDates(n.dates, n.year, true) : `未発表（例年${f.period}）`;
      },
    },
    { label: "例年の時期", value: (f) => f.period },
    { label: "都道府県", value: (f) => `${f.pref}（${f.region}）` },
    { label: "会場", value: (f) => f.venue },
    { label: "形式", value: (f) => f.format },
    { label: "規模", value: (f) => ({ 大: "大型", 中: "中規模", 小: "小規模" })[f.size] ?? f.size },
    { label: "特徴", value: (f) => (f.features.length ? f.features.join("・") : "—") },
    { label: "アクセス", value: (f) => f.access ?? "公式サイトでご確認ください" },
    { label: "主な出演者", value: (f) => (f.artists.length ? `${f.artists.slice(0, 6).join("、")} など` : "—") },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="shadow-soft flex flex-col gap-3 rounded-[22px] bg-white/70 p-5 sm:flex-row sm:items-end">
        {Array.from({ length: MAX }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: 選択欄は位置で決まる
          <label key={i} className="flex flex-1 flex-col gap-1.5 text-xs font-black">
            <span className="text-muted">フェス {i + 1}</span>
            <select
              className="border-line text-ink rounded-xl border bg-white px-3 py-2.5 text-sm font-bold"
              value={picked[i] ?? ""}
              onChange={(e) => {
                const next = [...picked];
                if (e.target.value) next[i] = e.target.value;
                else next.splice(i, 1);
                setPicked([...new Set(next.filter(Boolean))].slice(0, MAX));
              }}
            >
              <option value="">選んでください</option>
              {items.map((f) => (
                <option key={f.slug} value={f.slug} disabled={picked.includes(f.slug) && picked[i] !== f.slug}>
                  {f.name}（{f.pref}）
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      {cols.length === 0 ? (
        <p className="text-muted m-0 text-center text-sm font-bold">比べたいフェスを選んでください（最大3つ）。</p>
      ) : (
        <div className="shadow-soft overflow-x-auto rounded-[22px] bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr>
                <th className="w-28 p-4" />
                {cols.map((f) => (
                  <th key={f.slug} scope="col" className="p-4 align-bottom">
                    <Link href={`/fes/${f.slug}`} className="text-brand text-base font-black">
                      {f.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-line border-t">
                  <th scope="row" className="text-muted p-4 align-top text-xs font-black">
                    {r.label}
                  </th>
                  {cols.map((f) => (
                    <td key={f.slug} className="text-ink p-4 align-top leading-[1.7]">
                      {r.value(f)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
