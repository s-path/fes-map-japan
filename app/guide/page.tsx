import type { Metadata } from "next";
import { ArticleCards } from "@/components/Article";
import { Footer, Header } from "@/components/Header";
import { articlesOf } from "@/lib/articles";

const title = "フェスの準備ガイド｜持ち物・服装・雨対策";
const description =
  "夏フェスの持ち物チェックリスト、フジロックの服装と雨対策、冬の屋内フェスの服装など、ロックフェスに行く前の準備をまとめた記事の一覧です。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guide" },
  openGraph: { type: "website", url: "/guide", title, description },
};

export default function GuideIndex() {
  const groups = [
    { heading: "準備ガイド", list: articlesOf("guide") },
    { heading: "フェス別ガイド", list: articlesOf("fes") },
    { heading: "特集", list: articlesOf("feature") },
    { heading: "速報", list: articlesOf("news") },
  ].filter((g) => g.list.length > 0);
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-[880px] flex-col gap-8 px-4 pt-10 sm:px-10">
        <div className="flex flex-col gap-2">
          <span className="font-display text-brand text-[44px] leading-none tracking-tight sm:text-6xl">GUIDE</span>
          <h1 className="text-ink m-0 text-2xl font-black sm:text-3xl">フェスの準備ガイド</h1>
          <p className="m-0 text-[15px] leading-[1.8]">
            持ち物・服装・雨対策など、フェスに行く前に知っておきたいことをまとめました。
          </p>
        </div>
        {groups.map((g) => (
          <section key={g.heading} className="flex flex-col gap-4">
            <h2 className="text-ink border-accent m-0 border-l-4 pl-3 text-xl font-black">{g.heading}</h2>
            <ArticleCards articles={g.list} />
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
