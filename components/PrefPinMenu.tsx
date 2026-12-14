"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { enFont } from "@/lib/fonts";

type Item = { slug: string; name: string; period: string };

/**
 * フェスが2つ以上ある県のピン。押すとその県のフェス一覧を開く。
 * 外側をクリックするか Esc キーで閉じる。
 */
export function PrefPinMenu({
  no,
  pref,
  items,
  style,
  alignRight,
  className,
  children,
}: {
  no: number;
  pref: string;
  items: Item[];
  style: CSSProperties;
  /** 地図の右寄りにあるピンは、一覧を左側に開いて画面からはみ出さないようにする */
  alignRight: boolean;
  className: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`${className} ${open ? "z-30" : ""}`} style={style}>
      <button
        type="button"
        className="group block cursor-pointer rounded-full"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${no}. ${pref}のフェス一覧（${items.length}件）を開く`}
        onClick={() => setOpen((v) => !v)}
      >
        {children}
      </button>
      {open && (
        <div
          id={menuId}
          className={`animate-pop shadow-lift absolute bottom-full mb-3 w-60 rounded-2xl bg-white p-3 text-left [animation-duration:.2s] ${alignRight ? "right-0" : "left-0"}`}
        >
          <p className="text-muted m-0 mb-1.5 flex justify-between px-1 text-xs font-bold tracking-[0.06em]">
            {no}. {pref}
            <span className="text-brand">{items.length}フェス</span>
          </p>
          <ul className="m-0 flex list-none flex-col p-0">
            {items.map((f) => (
              <li key={f.slug}>
                <Link
                  href={`/fes/${f.slug}`}
                  className="hover:bg-surface flex flex-col rounded-lg px-1 py-1.5 no-underline"
                >
                  <span className={`${enFont(f.name)} text-ink text-sm leading-snug font-extrabold`}>{f.name}</span>
                  <span className="text-muted text-xs">{f.period}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
