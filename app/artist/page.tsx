import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Header";
import { ARTISTS } from "@/lib/lists";

const title = "アーティストでさがす｜出演したロックフェス一覧";
const description = "大型ロックフェスの主な出演者から、アーティストごとに出演したフェスを探せます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/artist" },
  openGraph: { url: "/artist", title, description },
};

export default function ArtistIndex() {
  const many = ARTISTS.filter((a) => a.shows.length > 1);
  const once = ARTISTS.filter((a) => a.shows.length === 1);
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-[960px] flex-col gap-7 px-4 pt-8 sm:px-10">
        <header className="flex flex-col gap-2.5">
          <span className="font-display text-brand text-[44px] leading-none tracking-tight sm:text-6xl">ARTIST</span>
          <h1 className="text-ink m-0 text-2xl font-black sm:text-3xl">アーティストでさがす</h1>
          <p className="m-0 text-[15px] leading-[1.9]">
            当サイトで主な出演者を載せている大型フェスの範囲で、アーティストごとに出演したフェスを一覧にしています（全
            {ARTISTS.length}組）。
          </p>
        </header>
        {[
          { heading: "複数のフェスに出演", list: many },
          { heading: "そのほかのアーティスト", list: once },
        ].map((g) => (
          <section key={g.heading} className="flex flex-col gap-3">
            <h2 className="text-ink m-0 text-lg font-black">{g.heading}</h2>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {g.list.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/artist/${a.slug}`}
                    className="text-body shadow-soft hover:text-brand inline-block rounded-full bg-white px-3.5 py-1.5 text-sm font-bold no-underline"
                  >
                    {a.name}
                    {a.shows.length > 1 && <span className="text-brand ml-1 text-xs">{a.shows.length}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
