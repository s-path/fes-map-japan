import Link from "next/link";
import { ArticleLinks } from "@/components/Article";
import { FesCalendar } from "@/components/FesCalendar";
import { FesFinder, type FinderItem } from "@/components/FesFinder";
import { FesMap } from "@/components/FesMap";
import { Footer, Header, SectionHead, Ticker } from "@/components/Header";
import { NextDateShort } from "@/components/NextDate";
import { OpenTickets } from "@/components/TicketBox";
import { BIG_FEST_SLUGS, FESTS, type Fest, getFest, REGIONS } from "@/data/fests";
import { LINEUPS, lineupArtists } from "@/data/lineups";
import { homeArticles } from "@/lib/articles";
import { todayJst } from "@/lib/date";
import { enFont } from "@/lib/fonts";
import { MONTHS, PREFS, TYPES } from "@/lib/lists";
import { ticketFests } from "@/lib/tickets";

const SHORT: Record<string, string> = {
  "fuji-rock": "FUJI ROCK",
  "rock-in-japan": "ROCK IN JAPAN",
  "summer-sonic-tokyo": "SUMMER SONIC",
  "rising-sun": "RISING SUN",
  arabaki: "ARABAKI",
  "kyoto-daisakusen": "京都大作戦",
  "viva-la-rock": "VIVA LA ROCK",
  "monster-bash": "MONSTER baSH",
};

/** 絞り込み用のデータ（月は日程が分かっている全ての年の開催月） */
function finderItems(): FinderItem[] {
  return FESTS.map((f) => {
    const latest = f.dates.length ? f.dates.toSorted().at(-1)?.slice(0, 4) : undefined;
    const first = f.dates.filter((d) => d.startsWith(latest ?? "")).toSorted()[0];
    const [, m = 12, d = 31] = first ? first.split("-").map(Number) : [];
    return {
      slug: f.slug,
      name: f.name,
      pref: f.pref,
      region: f.region,
      format: f.format,
      size: f.size,
      months: [...new Set(f.dates.map((x) => Number(x.slice(5, 7))))],
      venue: f.venue,
      artists: (LINEUPS[f.slug] ?? []).flatMap((l) => lineupArtists(l)),
      allDates: f.dates,
      period: f.period,
      order: m * 31 + d,
    };
  });
}

// 締め切りを過ぎたチケットの受付を、1日1回作り直して外す
export const revalidate = 86400;

const SECTION = "mx-auto max-w-[1280px] px-4 pt-10 pb-4 sm:px-10 sm:pt-18 sm:pb-6";

export default function Home() {
  const big = BIG_FEST_SLUGS.map((s) => getFest(s)).filter((f): f is Fest => Boolean(f));
  const today = todayJst();

  return (
    <>
      <Header />
      <Ticker />

      <section id="map" className="bg-fv relative overflow-hidden px-4 pt-8 pb-7 sm:px-6 sm:pt-14 sm:pb-10">
        <h1 className="sr-only">FES MAP JAPAN 全国ロックフェスマップ</h1>
        <div className="mx-auto mb-4 flex max-w-[1360px] flex-col items-start gap-3.5 text-left sm:gap-[18px]">
          <span className="animate-pop text-brand inline-flex items-center gap-2 rounded-full bg-white/70 py-1.5 pr-3.5 pl-2.5 text-[13px] font-extrabold tracking-[0.04em] backdrop-blur-md">
            <i className="bg-accent size-2 rounded-full" />
            全国ロックフェスマップ 2026-2027
          </span>
          <p className="m-0 max-w-[640px] text-sm leading-[1.9] font-medium sm:text-[17px]">
            地図から気になるフェスを選んでください。日程・会場・アクセス・宿まで、行くための情報をまとめました。
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="#big"
              className="bg-brand shadow-btn hover:shadow-lift inline-block rounded-full px-5 py-3 text-[15px] font-bold text-white no-underline transition hover:-translate-y-0.5 hover:text-white sm:px-[26px] sm:py-3.5"
            >
              大型フェスを見る →
            </Link>
            <div className="animate-pop flex items-baseline gap-1.5 [animation-delay:.4s]">
              <b className="font-en text-brand text-[40px] leading-none font-black tracking-[-0.04em]">
                {FESTS.length}
              </b>
              <span className="text-sm font-bold">フェス掲載中</span>
            </div>
          </div>
        </div>
        <FesMap />
      </section>

      <section id="tickets" className={SECTION}>
        <SectionHead en="TICKETS" jp="受付中のチケット" />
        <OpenTickets fests={ticketFests(today)} today={today} />
        <p className="m-0 mt-5">
          <Link href="/tickets" className="text-brand text-[15px] font-bold">
            チケットの先行・締め切り一覧を見る →
          </Link>
        </p>
      </section>

      <section id="calendar" className={SECTION}>
        <SectionHead en="CALENDAR" jp="開催カレンダー" />
        <FesCalendar />
      </section>

      <section id="search" className={SECTION}>
        <SectionHead en="SEARCH" jp="条件でさがす" />
        <FesFinder items={finderItems()} regions={REGIONS} today={today} />
      </section>

      <section id="big" className={SECTION}>
        <SectionHead en="BIG FES!!" jp="大型フェス" />
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
          {big.map((f) => (
            <Link
              key={f.slug}
              href={`/fes/${f.slug}`}
              className="group shadow-lift flex flex-col overflow-hidden rounded-[22px] bg-white no-underline transition duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1.5"
            >
              <div className="bg-brand group-hover:bg-accent relative flex h-24 items-end p-3.5 transition-colors duration-250 sm:h-[120px]">
                <span className="bg-lemon text-body absolute top-3 left-3 rounded-full px-3 py-0.5 text-[13px] font-black">
                  {f.period}
                </span>
                <span
                  className={`${enFont(SHORT[f.slug] ?? f.name)} text-xl font-black tracking-tight text-white sm:text-2xl`}
                >
                  {SHORT[f.slug] ?? f.name}
                </span>
              </div>
              <div className="flex flex-col gap-1.5 px-[18px] pt-4 pb-5">
                <b className={`${enFont(f.name)} text-[17px] font-black`}>{f.name}</b>
                <span className="text-sm">
                  {f.pref}・{f.venue}
                </span>
                <span className="text-ink text-sm font-bold">
                  <NextDateShort dates={f.dates} period={f.period} today={today} countdown />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="guide" className={SECTION}>
        <SectionHead en="GUIDE" jp="フェスの特集と準備ガイド" />
        <ArticleLinks articles={homeArticles(today)} />
        <p className="m-0 mt-5">
          <Link href="/guide" className="text-brand text-[15px] font-bold">
            記事をすべて見る →
          </Link>
        </p>
      </section>

      <section id="area" className={SECTION}>
        <SectionHead en="AREA" jp="地方からさがす" />
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
          {REGIONS.map((r) => {
            const list = FESTS.filter((f) => f.region === r);
            return (
              <div key={r} className="shadow-soft rounded-[18px] bg-white px-5 py-[18px]">
                <h3 className="text-brand m-0 mb-2.5 flex justify-between text-base font-black">
                  {r}
                  <span className="text-muted text-[13px]">{list.length}フェス</span>
                </h3>
                <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                  {list.map((f) => (
                    <li key={f.slug}>
                      <Link href={`/fes/${f.slug}`} className="text-ink text-sm font-bold no-underline">
                        {f.name}
                      </Link>
                      <small className="text-muted ml-1.5 text-xs">
                        <NextDateShort dates={f.dates} period={f.period} today={today} compact />
                      </small>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="mt-8 flex flex-col gap-5">
          {[
            { label: "都道府県", links: PREFS.map((p) => ({ href: `/area/${p.slug}`, text: p.pref })) },
            { label: "開催月", links: MONTHS.map((m) => ({ href: `/month/${m.month}`, text: `${m.month}月` })) },
            {
              label: "形式・出演者",
              links: [
                ...TYPES.map((t) => ({ href: `/type/${t.slug}`, text: t.label })),
                { href: "/artist", text: "アーティストでさがす" },
              ],
            },
          ].map((g) => (
            <div key={g.label} className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
              <span className="text-muted w-24 shrink-0 pt-1.5 text-xs font-black tracking-[0.08em]">{g.label}</span>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-body shadow-soft hover:text-brand inline-block rounded-full bg-white px-3.5 py-1.5 text-sm font-bold no-underline"
                    >
                      {l.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
