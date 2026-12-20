"use client";

// お気に入り。この端末のブラウザ（localStorage）にだけ保存し、サーバーには送らない。

import { useCallback, useEffect, useState } from "react";

const KEY = "fmj:favs";
const EVENT = "fmj:favs-changed";

function read(): string[] {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function useFavs(): [string[], (slug: string) => void] {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setFavs(read());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const toggle = useCallback((slug: string) => {
    const cur = read();
    const next = cur.includes(slug) ? cur.filter((x) => x !== slug) : [...cur, slug];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // 保存できない環境（プライベートブラウズなど）では、その場の表示だけ切り替える
    }
    setFavs(next);
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [favs, toggle];
}

/** ★ボタン。variant="pill" は詳細ページ用の文字つき */
export function FavButton({ slug, name, variant = "icon" }: { slug: string; name: string; variant?: "icon" | "pill" }) {
  const [favs, toggle] = useFavs();
  const on = favs.includes(slug);
  const label = on ? `${name}をお気に入りから外す` : `${name}をお気に入りに追加`;
  if (variant === "pill") {
    return (
      <button
        type="button"
        aria-pressed={on}
        onClick={() => toggle(slug)}
        className={`inline-block cursor-pointer rounded-full px-[22px] py-3.5 text-[15px] font-bold transition hover:-translate-y-0.5 ${
          on ? "bg-lemon text-ink" : "bg-white/15 text-white ring-1 ring-white/60"
        }`}
      >
        {on ? "★ お気に入りに保存済み" : "☆ お気に入りに追加"}
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      className={`grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-lg leading-none transition hover:scale-110 ${
        on ? "text-accent" : "text-muted"
      }`}
    >
      {on ? "★" : "☆"}
    </button>
  );
}
