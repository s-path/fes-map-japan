import type { Metadata } from "next";
import { type CompareItem, CompareTable } from "@/components/CompareTable";
import { Footer, Header } from "@/components/Header";
import { ACCESS } from "@/data/access";
import { FESTS } from "@/data/fests";
import { latestLineup, lineupArtists } from "@/data/lineups";
import { todayJst } from "@/lib/date";
import { festFeatures } from "@/lib/features";

const title = "フェスを比べる｜日程・会場・形式・アクセスの比較";
const description =
  "全国のロックフェスから最大3つを選んで、次回の日程・会場・形式・規模・アクセス・主な出演者を並べて比べられます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/compare" },
  openGraph: { url: "/compare", title, description },
};

export default function ComparePage() {
  const items: CompareItem[] = FESTS.map((f) => {
    const l = latestLineup(f.slug);
    return {
      slug: f.slug,
      name: f.name,
      pref: f.pref,
      region: f.region,
      venue: f.venue,
      format: f.format,
      size: f.size,
      period: f.period,
      dates: f.dates,
      access: ACCESS[f.slug]?.[0],
      artists: l ? lineupArtists(l) : [],
      features: festFeatures(f),
    };
  });
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-[1080px] flex-col gap-6 px-4 pt-8 sm:px-10">
        <header className="flex flex-col gap-2.5">
          <span className="font-display text-brand text-[44px] leading-none tracking-tight sm:text-6xl">COMPARE</span>
          <h1 className="text-ink m-0 text-2xl font-black sm:text-3xl">フェスを比べる</h1>
          <p className="m-0 text-[15px] leading-[1.9]">{description}</p>
        </header>
        <CompareTable items={items} today={todayJst()} />
      </main>
      <Footer />
    </>
  );
}
