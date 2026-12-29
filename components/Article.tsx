import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";
import { getFest } from "@/data/fests";
import { amazonSearchUrl, amazonTag } from "@/lib/amazon";
import { type Article, KIND_LABEL, relatedArticles } from "@/lib/articles";
import { toJsonLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Footer, Header } from "./Header";

/** 持ち物カードの並び。記事の中で <Items> … </Items> と書く */
function Items({ children }: { children: ReactNode }) {
  return <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">{children}</ul>;
}

/**
 * 持ち物カード。記事の中で次のように書く：
 * <Item name="モバイルバッテリー" must keyword="Amazonで探す言葉" tips="コツ1｜コツ2">説明</Item>
 * 持ち物ではないもの（行き方・泊まり方の比較など）は label="宿が多い" のように、ラベルの文字を自分で決められる。
 */
function Item({
  name,
  must,
  label,
  keyword,
  tips,
  children,
}: {
  name: string;
  must?: boolean;
  label?: string;
  keyword?: string;
  tips?: string;
  children?: ReactNode;
}) {
  const tag = amazonTag();
  const tipList = tips ? tips.split("｜").filter(Boolean) : [];
  return (
    <li className="shadow-soft flex flex-col gap-2.5 rounded-2xl bg-white p-5">
      <div className="flex items-center gap-2">
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-black ${must && !label ? "bg-lemon text-ink" : "bg-ev-blue text-brand"}`}
        >
          {label ?? (must ? "必ず用意" : "あると快適")}
        </span>
        <h3 className="text-ink m-0 text-base font-black">{name}</h3>
      </div>
      <div className="text-sm leading-[1.8] [&_p]:m-0">{children}</div>
      {tipList.length > 0 && (
        <ul className="m-0 flex list-disc flex-col gap-0.5 pl-5 text-sm leading-[1.7]">
          {tipList.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {tag && keyword && (
        <a
          href={amazonSearchUrl(keyword, tag)}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="bg-surface text-brand mt-auto inline-block w-fit rounded-full px-4 py-2 text-sm font-bold no-underline transition hover:-translate-y-0.5"
        >
          Amazonで探す ↗<span className="sr-only">（{name}・新しいタブで開く）</span>
        </a>
      )}
    </li>
  );
}

/** 記事の中のリンク。サイト内は Link、外部は別タブで開く */
function A({ href = "", children }: { href?: string; children?: ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className="text-brand font-bold">
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand font-bold">
      {children} ↗
    </a>
  );
}

const MDX = {
  Items,
  Item,
  a: A,
  h2: ({ children }: { children?: ReactNode }) => (
    <h2 className="text-ink border-accent m-0 mt-4 border-l-4 pl-3 text-xl font-black">{children}</h2>
  ),
  h3: ({ children }: { children?: ReactNode }) => (
    <h3 className="text-ink m-0 mt-2 text-[17px] font-black">{children}</h3>
  ),
  p: ({ children }: { children?: ReactNode }) => <p className="m-0 text-[15px] leading-[1.9]">{children}</p>,
  ul: ({ children }: { children?: ReactNode }) => (
    <ul className="m-0 flex list-disc flex-col gap-1 pl-6 text-[15px] leading-[1.8]">{children}</ul>
  ),
  ol: ({ children }: { children?: ReactNode }) => (
    <ol className="m-0 flex list-decimal flex-col gap-1 pl-6 text-[15px] leading-[1.8]">{children}</ol>
  ),
};

const ymd = (d: string) => d.replaceAll("-", ".");

/** 記事ページ（準備ガイド・フェス別ガイド・速報・特集で共通） */
export function ArticleView({ article: a }: { article: Article }) {
  const hasLinks = Boolean(amazonTag()) && a.body.includes("keyword=");
  const fests = a.fests.map(getFest).filter((f) => f !== undefined);
  const parent = a.kind === "fes" && a.fest ? getFest(a.fest) : undefined;
  const others = relatedArticles(a);
  const url = `${SITE_URL}${a.url}`;
  const crumbs = parent
    ? [{ name: parent.name, href: `/fes/${parent.slug}` }]
    : [{ name: KIND_LABEL[a.kind], href: `/${a.kind}` }];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": a.kind === "news" ? "NewsArticle" : "Article",
      headline: a.title,
      description: a.description,
      datePublished: a.publishedAt,
      dateModified: a.updatedAt,
      mainEntityOfPage: url,
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ name: SITE_NAME, href: "/" }, ...crumbs, { name: a.title, href: a.url }].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${c.href}`,
      })),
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
      <main className="mx-auto flex max-w-[880px] flex-col gap-8 px-4 pt-6 sm:px-10">
        <nav className="text-muted text-[13px]" aria-label="パンくず">
          <Link href="/" className="no-underline">
            トップ
          </Link>
          {crumbs.map((c) => (
            <span key={c.href}>
              {" ／ "}
              <Link href={c.href} className="no-underline">
                {c.name}
              </Link>
            </span>
          ))}
        </nav>
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-lemon text-ink rounded-full px-2.5 py-0.5 text-xs font-black">
              {KIND_LABEL[a.kind]}
            </span>
            {hasLinks && <span className="text-muted rounded-full bg-white px-2 py-0.5 text-[11px] font-bold">PR</span>}
            <span className="text-muted text-xs font-bold">
              {a.updatedAt !== a.publishedAt ? `${ymd(a.updatedAt)} 更新` : `${ymd(a.publishedAt)} 公開`}
            </span>
          </div>
          <h1 className="text-ink m-0 text-2xl leading-snug font-black sm:text-[32px]">{a.title}</h1>
        </header>

        <div className="flex flex-col gap-4">
          <MDXRemote source={a.body} components={MDX} />
        </div>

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
                    {f.name}の日程・アクセス・宿 →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {others.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-ink m-0 text-lg font-black">あわせて読みたい</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {others.map((x) => (
                <li key={x.url}>
                  <Link href={x.url} className="text-brand text-[15px] font-bold">
                    {x.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

/** 記事の一覧（カード） */
export function ArticleCards({ articles }: { articles: Article[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-4 p-0">
      {articles.map((a) => (
        <li key={a.url}>
          <Link
            href={a.url}
            className="shadow-soft hover:shadow-lift flex flex-col gap-2 rounded-[22px] bg-white px-6 py-5 no-underline transition hover:-translate-y-0.5"
          >
            <span className="text-muted flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="bg-surface text-body rounded-full px-2 py-0.5">{KIND_LABEL[a.kind]}</span>
              {ymd(a.updatedAt)}
            </span>
            <span className="text-ink text-lg leading-snug font-black">{a.title}</span>
            <span className="text-body text-sm leading-[1.8]">{a.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 記事へのリンクのまとまり（トップや一覧ページ用。題名だけの小さいカード） */
export function ArticleLinks({ articles }: { articles: Article[] }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <li key={a.url}>
          <Link
            href={a.url}
            className="shadow-soft hover:shadow-lift flex h-full flex-col items-start gap-2 rounded-2xl bg-white px-5 py-4 no-underline transition hover:-translate-y-0.5"
          >
            <span className="bg-surface text-body rounded-full px-2 py-0.5 text-xs font-bold">
              {KIND_LABEL[a.kind]}
            </span>
            <span className="text-ink text-[15px] leading-[1.6] font-black">{a.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
