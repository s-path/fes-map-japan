import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLinks } from "@/components/Article";
import { FestCards, LinkChips, ListPage } from "@/components/FestList";
import { articlesForFests } from "@/lib/articles";
import { todayJst } from "@/lib/date";
import { getPref, PREFS, prefFull } from "@/lib/lists";

type Props = { params: Promise<{ pref: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PREFS.map((p) => ({ pref: p.slug }));

function texts(slug: string) {
  const p = getPref(slug);
  if (!p) return undefined;
  const name = prefFull(p.pref);
  const title = `${name}のロックフェス一覧`;
  const description = `${name}で開かれるロックフェス${p.fests.length}件（${p.fests
    .slice(0, 3)
    .map((f) => f.name)
    .join("、")}${p.fests.length > 3 ? " など" : ""}）の日程・会場・アクセスをまとめています。`;
  return { p, name, title, description };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = texts((await params).pref);
  if (!t) return {};
  const url = `/area/${t.p.slug}`;
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: url },
    openGraph: { url, title: t.title, description: t.description },
  };
}

export default async function AreaPage({ params }: Props) {
  const t = texts((await params).pref);
  if (!t) notFound();
  const articles = articlesForFests(t.p.fests.map((f) => f.slug));
  return (
    <ListPage
      path={`/area/${t.p.slug}`}
      crumbs={[{ name: t.p.fests[0].region, href: "/#area" }, { name: t.name }]}
      kicker={`${t.p.fests[0].region}・${t.p.fests.length}フェス`}
      title={t.title}
      lead={t.description}
      fests={t.p.fests}
    >
      <FestCards fests={t.p.fests} today={todayJst()} />
      {articles.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-ink m-0 text-lg font-black">これらのフェスの記事</h2>
          <ArticleLinks articles={articles} />
        </section>
      )}
      <LinkChips
        heading="ほかの都道府県"
        links={PREFS.map((x) => ({
          href: `/area/${x.slug}`,
          label: `${x.pref}（${x.fests.length}）`,
          on: x.slug === t.p.slug,
        }))}
      />
    </ListPage>
  );
}
