import Link from "next/link";

export function Header() {
  return (
    <header className="hd">
      <Link href="/" className="hd-logo">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#E0226C" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        <span className="logo">FES MAP JAPAN</span>
      </Link>
      <nav className="nv">
        <Link href="/#map">地図でさがす</Link>
        <Link href="/#calendar">カレンダー</Link>
        <Link href="/#big">大型フェス</Link>
        <Link href="/#area">地方でさがす</Link>
      </nav>
    </header>
  );
}

export function Ticker() {
  const names = "FUJI ROCK ★ ROCK IN JAPAN ★ SUMMER SONIC ★ RISING SUN ★ ARABAKI ★ 京都大作戦 ★ VIVA LA ROCK ★ MONSTER baSH ★ RUSH BALL ★ SWEET LOVE SHOWER ★";
  return (
    <div className="tk-wrap" aria-hidden="true">
      <div className="tk">
        <span>{names}</span>
        <span>{names}</span>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="ft">
      <span className="logo">FES MAP JAPAN</span>
      <p>掲載情報は各フェスの公式サイトで確認しています。最新情報は必ず公式サイトでご確認ください。</p>
    </footer>
  );
}
