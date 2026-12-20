"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatYearDates, nextEdition } from "@/data/fests";
import { enFont } from "@/lib/fonts";
import { distanceKm, PREF_COORDS } from "@/lib/prefCoords";
import { FavButton, useFavs } from "./Favs";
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
  venue: string;
  /** 主な出演者（載せているフェスだけ） */
  artists: string[];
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
  const [q, setQ] = useState("");
  const [pref, setPref] = useState("");
  const [favOnly, setFavOnly] = useState(false);
  const [here, setHere] = useState<[number, number] | null>(null);
  const [geoMsg, setGeoMsg] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [favs] = useFavs();
  const prefs = useMemo(() => [...new Set(items.map((f) => f.pref))], [items]);

  // 条件を URL（?m=8&s=キャンプ…）に残し、共有や再訪で同じ結果が出るようにする
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const list = (k: string) => (p.get(k) ?? "").split(",").filter(Boolean);
    setMonths(
      list("m")
        .map(Number)
        .filter((m) => m >= 1 && m <= 12),
    );
    setStyles(list("s").filter((x): x is Style => (STYLES as string[]).includes(x)));
    setAreas(list("a").filter((x) => regions.includes(x)));
    setSizes(list("z").filter((x): x is FinderItem["size"] => ["大", "中", "小"].includes(x)));
    setPref(prefs.includes(p.get("p") ?? "") ? (p.get("p") ?? "") : "");
    setQ((p.get("q") ?? "").slice(0, 40));
    setFavOnly(p.get("fav") === "1");
    setLoaded(true);
  }, [regions, prefs]);
  useEffect(() => {
    if (!loaded) return;
    const p = new URLSearchParams();
    if (months.length) p.set("m", months.join(","));
    if (styles.length) p.set("s", styles.join(","));
    if (areas.length) p.set("a", areas.join(","));
    if (sizes.length) p.set("z", sizes.join(","));
    if (pref) p.set("p", pref);
    if (q.trim()) p.set("q", q.trim());
    if (favOnly) p.set("fav", "1");
    const qs = p.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, [loaded, months, styles, areas, sizes, pref, q, favOnly]);

  const locate = () => {
    if (here) {
      setHere(null);
      setGeoMsg("");
      return;
    }
    if (!navigator.geolocation) {
      setGeoMsg("この端末では現在地を使えません。");
      return;
    }
    setGeoMsg("現在地を確認しています…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setHere([pos.coords.latitude, pos.coords.longitude]);
        setGeoMsg("");
      },
      () => setGeoMsg("現在地を取得できませんでした。端末の設定で位置情報を許可してください。"),
      { maximumAge: 600000, timeout: 10000 },
    );
  };

  const word = q.trim().toLowerCase();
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
            (sizes.length === 0 || sizes.includes(f.size)) &&
            (!pref || f.pref === pref) &&
            (!favOnly || favs.includes(f.slug)) &&
            (!word || [f.name, f.pref, f.venue, ...f.artists].some((x) => x.toLowerCase().includes(word))),
        )
        .map((f) => ({
          ...f,
          km: here && PREF_COORDS[f.pref] ? Math.round(distanceKm(here, PREF_COORDS[f.pref]) / 10) * 10 : undefined,
        }))
        .sort((a, b) =>
          a.km !== undefined && b.km !== undefined && a.km !== b.km
            ? a.km - b.km
            : a.next && b.next
              ? a.next.localeCompare(b.next)
              : a.next
                ? -1
                : b.next
                  ? 1
                  : a.order - b.order,
        ),
    [items, months, styles, areas, sizes, today, pref, favOnly, favs, word, here],
  );
  const filtered = months.length + styles.length + areas.length + sizes.length > 0 || Boolean(pref || word || favOnly);

  return (
    <div className="flex flex-col gap-6">
      <div className="shadow-soft flex flex-col gap-4 rounded-[22px] bg-white/70 p-5 sm:p-6">
        <Row label="検索">
          <input
            type="search"
            value={q}
            maxLength={40}
            onChange={(e) => setQ(e.target.value)}
            placeholder="フェス名・会場・アーティスト名"
            aria-label="フェス名・会場・アーティスト名でさがす"
            className="border-line text-ink w-full max-w-[360px] rounded-full border bg-white px-4 py-2 text-sm font-bold"
          />
        </Row>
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
        <Row label="都道府県">
          <select
            value={pref}
            onChange={(e) => setPref(e.target.value)}
            aria-label="都道府県でしぼる"
            className="border-line text-ink rounded-full border bg-white px-4 py-2 text-sm font-bold"
          >
            <option value="">すべて</option>
            {prefs.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Row>
        <Row label="規模">
          {SIZES.map((s) => (
            <Chip key={s.v} on={sizes.includes(s.v)} onClick={() => setSizes(toggle(sizes, s.v))}>
              {s.label}
            </Chip>
          ))}
        </Row>
        <Row label="そのほか">
          <Chip on={favOnly} onClick={() => setFavOnly(!favOnly)}>
            ★ お気に入りだけ{favs.length > 0 ? `（${favs.length}）` : ""}
          </Chip>
          <Chip on={Boolean(here)} onClick={locate}>
            現在地から近い順
          </Chip>
          <Link
            href={favs.length > 0 ? `/compare?f=${favs.slice(0, 3).join(",")}` : "/compare"}
            className="text-body shadow-soft hover:text-brand rounded-full bg-white px-3.5 py-1.5 text-sm font-bold no-underline"
          >
            フェスを比べる →
          </Link>
          {geoMsg && (
            <span className="text-muted w-full text-xs" role="status">
              {geoMsg}
            </span>
          )}
          {here && (
            <span className="text-muted w-full text-xs">
              距離は各都道府県の県庁所在地までの目安です。位置情報はこの端末の中だけで使い、送信しません。
            </span>
          )}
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
                setPref("");
                setQ("");
                setFavOnly(false);
              }}
            >
              条件をクリア
            </button>
          )}
        </div>
      </div>

      {result.length === 0 ? (
        <p className="text-muted m-0 text-center text-sm font-bold">
          {favOnly && favs.length === 0
            ? "お気に入りはまだありません。フェスの ☆ を押すと、この端末に保存されます。"
            : "条件に合うフェスがありません。条件を減らしてみてください。"}
        </p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {(showAll ? result : result.slice(0, INITIAL)).map((f) => (
            <li key={f.slug} className="relative">
              <Link
                href={`/fes/${f.slug}`}
                className="shadow-soft hover:shadow-lift flex h-full flex-col gap-1.5 rounded-2xl bg-white px-4 py-3.5 no-underline transition hover:-translate-y-0.5"
              >
                <span className="text-muted flex items-center justify-between gap-2 text-xs font-bold">
                  {f.region === f.pref ? f.pref : `${f.region}・${f.pref}`}
                  {f.km !== undefined && `・約${f.km}km`}
                  <span className="bg-surface text-body mr-8 rounded-full px-2 py-0.5 text-[11px]">{f.format}</span>
                </span>
                <span className={`${enFont(f.name)} text-ink text-[15px] leading-snug font-extrabold`}>{f.name}</span>
                <span className="text-body text-[13px]">{f.dates}</span>
              </Link>
              <span className="absolute top-1.5 right-1.5">
                <FavButton slug={f.slug} name={f.name} />
              </span>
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
