import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Header";
import { GUIDES } from "@/data/guides";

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
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-[880px] flex-col gap-6 px-4 pt-10 sm:px-10">
        <div className="flex flex-col gap-2">
          <span className="font-en text-brand text-[44px] leading-none font-black tracking-tight sm:text-6xl">
            GUIDE
          </span>
          <h1 className="text-ink m-0 text-2xl font-black sm:text-3xl">フェスの準備ガイド</h1>
          <p className="m-0 text-[15px] leading-[1.8]">
            持ち物・服装・雨対策など、フェスに行く前に知っておきたいことをまとめました。
          </p>
        </div>
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guide/${g.slug}`}
                className="shadow-soft hover:shadow-lift flex flex-col gap-2 rounded-[22px] bg-white px-6 py-5 no-underline transition hover:-translate-y-0.5"
              >
                <span className="text-ink text-lg leading-snug font-black">{g.title}</span>
                <span className="text-body text-sm leading-[1.8]">{g.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
