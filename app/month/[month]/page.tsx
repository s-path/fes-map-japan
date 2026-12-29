import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLinks } from "@/components/Article";
import { FestCards, LinkChips, ListPage } from "@/components/FestList";
import { articlesForFests } from "@/lib/articles";
import { todayJst } from "@/lib/date";
import { getMonth, MONTHS } from "@/lib/lists";

type Props = { params: Promise<{ month: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => MONTHS.map((m) => ({ month: String(m.month) }));

function texts(month: string) {
  const m = getMonth(month);
  if (!m) return undefined;
  const title = `${m.month}月のロックフェス一覧`;
  const description = `${m.month}月に開かれる全国のロックフェス${m.fests.length}件（${m.fests
    .slice(0, 3)
    .map((f) => f.name)
    .join("、")}${m.fests.length > 3 ? " など" : ""}）の日程と会場をまとめています。`;
  return { m, title, description };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = texts((await params).month);
  if (!t) return {};
  const url = `/month/${t.m.month}`;
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: url },
    openGraph: { url, title: t.title, description: t.description },
  };
}

export default async function MonthPage({ params }: Props) {
  const t = texts((await params).month);
  if (!t) notFound();
  const articles = articlesForFests(t.m.fests.map((f) => f.slug));
  return (
    <ListPage
      path={`/month/${t.m.month}`}
      crumbs={[{ name: "カレンダー", href: "/#calendar" }, { name: `${t.m.month}月` }]}
      kicker={`${t.m.fests.length}フェス`}
      title={t.title}
      lead={`${t.description}日程が未発表のフェスは、例年の開催時期で載せています。`}
      fests={t.m.fests}
    >
      <FestCards fests={t.m.fests} today={todayJst()} />
      {articles.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-ink m-0 text-lg font-black">これらのフェスの記事</h2>
          <ArticleLinks articles={articles} />
        </section>
      )}
      <LinkChips
        heading="ほかの月"
        links={MONTHS.map((x) => ({
          href: `/month/${x.month}`,
          label: `${x.month}月（${x.fests.length}）`,
          on: x.month === t.m.month,
        }))}
      />
    </ListPage>
  );
}
