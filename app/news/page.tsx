import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCards } from "@/components/Article";
import { Footer, Header } from "@/components/Header";
import { articlesOf } from "@/lib/articles";

const title = "フェスの速報｜日程・出演者の発表";
const description = "全国のロックフェスの日程発表、出演アーティストの発表、チケット発売などの速報をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/news" },
  openGraph: { type: "website", url: "/news", title, description },
};

export default function Page() {
  const list = articlesOf("news");
  // 記事がまだないあいだは一覧ページを出さない
  if (list.length === 0) notFound();
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-[880px] flex-col gap-6 px-4 pt-10 sm:px-10">
        <div className="flex flex-col gap-2">
          <span className="font-display text-brand text-[44px] leading-none tracking-tight sm:text-6xl">NEWS</span>
          <h1 className="text-ink m-0 text-2xl font-black sm:text-3xl">{title.split("｜")[0]}</h1>
          <p className="m-0 text-[15px] leading-[1.8]">{description}</p>
        </div>
        <ArticleCards articles={list} />
      </main>
      <Footer />
    </>
  );
}
