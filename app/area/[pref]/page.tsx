import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FestCards, LinkChips, ListPage } from "@/components/FestList";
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
