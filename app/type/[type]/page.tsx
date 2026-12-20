import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FestCards, LinkChips, ListPage } from "@/components/FestList";
import { todayJst } from "@/lib/date";
import { getType, TYPES } from "@/lib/lists";

type Props = { params: Promise<{ type: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => TYPES.map((t) => ({ type: t.slug }));

function texts(slug: string) {
  const t = getType(slug);
  if (!t) return undefined;
  const title = `${t.label}の一覧`;
  const description = `全国の${t.label}${t.fests.length}件（${t.fests
    .slice(0, 3)
    .map((f) => f.name)
    .join("、")} など）の日程・会場・アクセスをまとめています。`;
  return { t, title, description };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = texts((await params).type);
  if (!x) return {};
  const url = `/type/${x.t.slug}`;
  return {
    title: x.title,
    description: x.description,
    alternates: { canonical: url },
    openGraph: { url, title: x.title, description: x.description },
  };
}

export default async function TypePage({ params }: Props) {
  const x = texts((await params).type);
  if (!x) notFound();
  return (
    <ListPage
      path={`/type/${x.t.slug}`}
      crumbs={[{ name: "条件でさがす", href: "/#search" }, { name: x.t.label }]}
      kicker={`${x.t.fests.length}フェス`}
      title={x.title}
      lead={x.t.lead}
      fests={x.t.fests}
    >
      <FestCards fests={x.t.fests} today={todayJst()} />
      <LinkChips
        heading="ほかの形式"
        links={TYPES.map((y) => ({
          href: `/type/${y.slug}`,
          label: `${y.label}（${y.fests.length}）`,
          on: y.slug === x.t.slug,
        }))}
      />
    </ListPage>
  );
}
