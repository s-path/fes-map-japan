import Link from "next/link";
import { affiliatePrograms } from "@/lib/affiliate";
import { enFont } from "@/lib/fonts";

const NAV = [
  { href: "/#map", label: "地図でさがす" },
  { href: "/#calendar", label: "カレンダー" },
  { href: "/#big", label: "大型フェス" },
  { href: "/#area", label: "地方でさがす" },
  { href: "/guide", label: "準備ガイド" },
];

const TICKER = [
  "FUJI ROCK",
  "ROCK IN JAPAN",
  "SUMMER SONIC",
  "RISING SUN",
  "ARABAKI",
  "京都大作戦",
  "VIVA LA ROCK",
  "MONSTER baSH",
  "RUSH BALL",
  "SWEET LOVE SHOWER",
];

/** 流れる帯の1周ぶん。英字のフェス名は Kavoon、日本語のものは従来のフォント */
function TickerRun() {
  return (
    <span>
      {TICKER.map((t) => (
        <span key={t}>
          <span className={enFont(t)}>{t}</span> ★{" "}
        </span>
      ))}
    </span>
  );
}

export function Header() {
  return (
    <header className="border-line bg-surface flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:gap-4 sm:px-10 sm:py-[18px]">
      <Link href="/" className="text-body flex items-center gap-2.5 no-underline">
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#E0226C"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        <span className="font-display text-xl tracking-tight sm:text-[22px]">FES MAP JAPAN</span>
      </Link>
      <nav className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-[13px] font-black sm:gap-7 sm:text-[15px]">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="text-body no-underline">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function Ticker() {
  return (
    <div className="bg-brand text-lemon overflow-hidden py-3" aria-hidden="true">
      <div className="animate-ticker font-en flex w-max gap-6 text-[15px] font-black tracking-tight whitespace-nowrap sm:gap-10 sm:text-xl">
        <TickerRun />
        <TickerRun />
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand mt-18 flex flex-wrap items-center justify-between gap-3 px-4 py-7 text-white sm:px-10 sm:py-8">
      <span className="font-display text-lemon text-xl tracking-tight sm:text-[22px]">FES MAP JAPAN</span>
      <div className="flex flex-col gap-1.5 text-[13px] opacity-90 sm:items-end">
        <p className="m-0">
          掲載情報は各フェスの公式サイトで確認しています。最新情報は必ず公式サイトでご確認ください。
        </p>
        {affiliatePrograms().length > 0 && (
          <p className="m-0">当サイトはアフィリエイト広告（{affiliatePrograms().join("・")}）を利用しています。</p>
        )}
        <Link href="/privacy" className="text-white underline underline-offset-2">
          プライバシーポリシー
        </Link>
      </div>
    </footer>
  );
}

export function SectionHead({ en, jp }: { en: string; jp: string }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <h2 className="m-0 flex flex-wrap items-baseline gap-x-[18px] gap-y-1.5">
        <span className="font-display text-brand text-[44px] leading-none tracking-tight sm:text-7xl">{en}</span>
        <span className="text-[15px] font-black sm:text-xl">{jp}</span>
      </h2>
    </div>
  );
}
