import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/Header";
import { getFest } from "@/data/fests";
import { GUIDES, type GuideItem, getGuide } from "@/data/guides";
import { amazonSearchUrl, amazonTag } from "@/lib/amazon";
import { toJsonLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guide/${g.slug}` },
    openGraph: { type: "article", url: `/guide/${g.slug}`, title: g.title, description: g.description },
  };
}

const PRIORITY: Record<GuideItem["priority"], { label: string; cls: string }> = {
  must: { label: "必ず用意", cls: "bg-lemon text-ink" },
  nice: { label: "あると快適", cls: "bg-ev-blue text-brand" },
};

function ItemCard({ item, tag }: { item: GuideItem; tag?: string }) {
  return (
    <li className="shadow-soft flex flex-col gap-2.5 rounded-2xl bg-white p-5">
      <div className="flex items-center gap-2">
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-black ${PRIORITY[item.priority].cls}`}>
          {PRIORITY[item.priority].label}
        </span>
        <h3 className="text-ink m-0 text-base font-black">{item.name}</h3>
      </div>
      <p className="m-0 text-sm leading-[1.8]">{item.why}</p>
      {item.tips && (
        <ul className="m-0 flex list-disc flex-col gap-0.5 pl-5 text-sm leading-[1.7]">
          {item.tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {tag && item.keyword && (
        <a
          href={amazonSearchUrl(item.keyword, tag)}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="bg-surface text-brand mt-auto inline-block w-fit rounded-full px-4 py-2 text-sm font-bold no-underline transition hover:-translate-y-0.5"
        >
          Amazonで探す ↗<span className="sr-only">（{item.name}・新しいタブで開く）</span>
        </a>
      )}
    </li>
  );
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const tag = amazonTag();
  const hasLinks = Boolean(tag) && g.sections.some((s) => s.kind === "items" && s.items.some((i) => i.keyword));
  const fests = g.fests.map(getFest).filter((f) => f !== undefined);
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  const url = `${SITE_URL}/guide/${g.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      dateModified: g.updatedAt,
      mainEntityOfPage: url,
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "フェスの準備ガイド", item: `${SITE_URL}/guide` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: 自前のデータから作る構造化データ（< はエスケープ済み）
        dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }}
      />
      <Header />
      <main className="mx-auto flex max-w-[880px] flex-col gap-8 px-4 pt-8 sm:px-10">
        <nav className="text-muted text-[13px] font-bold">
          <Link href="/" className="text-muted no-underline">
            TOP
          </Link>{" "}
          ›{" "}
          <Link href="/guide" className="text-muted no-underline">
            準備ガイド
          </Link>
        </nav>
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {hasLinks && <span className="text-muted rounded-full bg-white px-2 py-0.5 text-[11px] font-bold">PR</span>}
            <span className="text-muted text-xs font-bold">{g.updatedAt.replaceAll("-", ".")} 更新</span>
          </div>
          <h1 className="text-ink m-0 text-2xl leading-snug font-black sm:text-[32px]">{g.title}</h1>
          <p className="m-0 text-[15px] leading-[1.9]">{g.intro}</p>
        </header>

        {g.sections.map((s) => (
          <section key={s.heading} className="flex flex-col gap-4">
            <h2 className="text-ink border-accent m-0 border-l-4 pl-3 text-xl font-black">{s.heading}</h2>
            {s.kind === "text" ? (
              s.paragraphs.map((p) => (
                <p key={p} className="m-0 text-[15px] leading-[1.9]">
                  {p}
                </p>
              ))
            ) : (
              <>
                {s.lead && <p className="m-0 text-[15px] leading-[1.9]">{s.lead}</p>}
                <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
                  {s.items.map((i) => (
                    <ItemCard key={i.name} item={i} tag={tag} />
                  ))}
                </ul>
              </>
            )}
          </section>
        ))}

        {hasLinks && (
          <p className="text-muted m-0 text-xs leading-relaxed">
            ※商品のリンクは Amazon
            の検索結果につながります（Amazonアソシエイト）。リンク先で購入すると、当サイトに紹介料が入ることがあります。
          </p>
        )}

        {fests.length > 0 && (
          <section className="shadow-soft flex flex-col gap-3 rounded-[22px] bg-white px-6 py-5">
            <h2 className="text-ink m-0 text-lg font-black">この記事のフェス</h2>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {fests.map((f) => (
                <li key={f.slug}>
                  <Link
                    href={`/fes/${f.slug}`}
                    className="bg-surface text-brand inline-block rounded-full px-4 py-2 text-sm font-bold no-underline"
                  >
                    {f.name}の日程・アクセス →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="flex flex-col gap-3">
          <h2 className="text-ink m-0 text-lg font-black">ほかの準備ガイド</h2>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {others.map((x) => (
              <li key={x.slug}>
                <Link href={`/guide/${x.slug}`} className="text-brand text-[15px] font-bold">
                  {x.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
