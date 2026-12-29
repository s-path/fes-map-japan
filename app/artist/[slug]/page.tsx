import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FestCards, ListPage } from "@/components/FestList";
import { todayJst } from "@/lib/date";
import { ARTISTS, getArtist } from "@/lib/lists";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ARTISTS.map((a) => ({ slug: a.slug }));

function texts(slug: string) {
  const a = getArtist(decodeURIComponent(slug));
  if (!a) return undefined;
  const years = [...new Set(a.shows.map((s) => s.year))].sort();
  const title = `${a.name}の出演ロックフェス（${years.join("・")}年）`;
  const description = `${a.name}が${years.join("・")}年に出演した・出演予定のロックフェス（${[
    ...new Set(a.shows.map((s) => s.fest.name)),
  ].join("、")}）と、各フェスの次回日程・会場をまとめています。`;
  return { a, title, description };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = texts((await params).slug);
  if (!t) return {};
  const url = `/artist/${encodeURIComponent(t.a.slug)}`;
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: url },
    openGraph: { url, title: t.title, description: t.description },
  };
}

const md = (d: string) => `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`;

export default async function ArtistPage({ params }: Props) {
  const t = texts((await params).slug);
  if (!t) notFound();
  const fests = [...new Set(t.a.shows.map((s) => s.fest))];
  const today = todayJst();
  const others = ARTISTS.filter((x) => x.slug !== t.a.slug && x.shows.some((s) => fests.includes(s.fest))).slice(0, 14);
  return (
    <ListPage
      path={`/artist/${encodeURIComponent(t.a.slug)}`}
      crumbs={[{ name: "アーティストでさがす", href: "/artist" }, { name: t.a.name }]}
      kicker="アーティストでさがす"
      title={t.title}
      lead={`${t.description}当サイトで主な出演者を載せているフェスの範囲での一覧です。最新の出演情報は各フェスの公式サイトでご確認ください。`}
      fests={fests}
    >
      <FestCards
        fests={fests}
        today={today}
        note={(f) => {
          return t.a.shows
            .filter((x) => x.fest === f)
            .map((s) => {
              // その年の開催がまだ終わっていなければ「出演予定」
              const upcoming = f.dates.some((d) => d.startsWith(String(s.year)) && d >= today);
              return `${s.year}年に${upcoming ? "出演予定" : "出演"}${s.days.length ? `（${s.days.map(md).join("・")}）` : ""}`;
            })
            .join("／");
        }}
      />
      {others.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-ink m-0 text-lg font-black">同じフェスに出演するアーティスト</h2>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {others.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/artist/${x.slug}`}
                  className="text-body shadow-soft hover:text-brand inline-block rounded-full bg-white px-3.5 py-1.5 text-sm font-bold no-underline"
                >
                  {x.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </ListPage>
  );
}
