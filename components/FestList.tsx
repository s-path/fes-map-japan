import Link from "next/link";
import type { Fest } from "@/data/fests";
import { enFont } from "@/lib/fonts";
import { toJsonLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Footer, Header } from "./Header";
import { NextDateShort } from "./NextDate";

/** フェスのカード一覧（県別・月別などの一覧ページ用） */
export function FestCards({
  fests,
  today,
  note,
}: {
  fests: Fest[];
  today: string;
  note?: (f: Fest) => string | undefined;
}) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
      {fests.map((f) => (
        <li key={f.slug}>
          <Link
            href={`/fes/${f.slug}`}
            className="shadow-soft hover:shadow-lift flex h-full flex-col gap-1.5 rounded-2xl bg-white px-5 py-4 no-underline transition hover:-translate-y-0.5"
          >
            <span className="text-muted flex items-center justify-between gap-2 text-xs font-bold">
              {f.pref}・{f.venue}
              <span className="bg-surface text-body shrink-0 rounded-full px-2 py-0.5 text-[11px]">{f.format}</span>
            </span>
            <span className={`${enFont(f.name)} text-ink text-[17px] leading-snug font-extrabold`}>{f.name}</span>
            <span className="text-body text-sm">
              <NextDateShort dates={f.dates} period={f.period} today={today} countdown />
            </span>
            {note?.(f) && <span className="text-accent text-[13px] font-bold">{note(f)}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export type Crumb = { name: string; href?: string };

/** 一覧ページの共通レイアウト（パンくず・見出し・構造化データ） */
export function ListPage({
  path,
  crumbs,
  kicker,
  title,
  lead,
  fests,
  children,
}: {
  path: string;
  crumbs: Crumb[];
  kicker: string;
  title: string;
  lead: string;
  fests: Fest[];
  children: React.ReactNode;
}) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: title,
      itemListElement: fests.map((f, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: f.name,
        url: `${SITE_URL}/fes/${f.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ name: SITE_NAME, href: "/" }, ...crumbs.slice(0, -1), { name: title, href: path }].map(
        (c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `${SITE_URL}${c.href === "/" ? "/" : c.href}`,
        }),
      ),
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
      <main className="mx-auto flex max-w-[960px] flex-col gap-7 px-4 pt-6 sm:px-10">
        <nav className="text-muted text-[13px]" aria-label="パンくず">
          <Link href="/" className="no-underline">
            トップ
          </Link>
          {crumbs.map((c) => (
            <span key={c.name}>
              {" ／ "}
              {c.href ? (
                <Link href={c.href} className="no-underline">
                  {c.name}
                </Link>
              ) : (
                c.name
              )}
            </span>
          ))}
        </nav>
        <header className="flex flex-col gap-2.5">
          <span className="text-accent text-[13px] font-black tracking-[0.06em]">{kicker}</span>
          <h1 className="text-ink m-0 text-2xl leading-snug font-black sm:text-[34px]">{title}</h1>
          <p className="m-0 text-[15px] leading-[1.9]">{lead}</p>
        </header>
        {children}
      </main>
      <Footer />
    </>
  );
}

/** ほかの一覧へのリンクのまとまり */
export function LinkChips({
  heading,
  links,
}: {
  heading: string;
  links: { href: string; label: string; on?: boolean }[];
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-ink m-0 text-lg font-black">{heading}</h2>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={l.on ? "page" : undefined}
              className={`inline-block rounded-full px-3.5 py-1.5 text-sm font-bold no-underline ${
                l.on ? "bg-brand text-white" : "text-body shadow-soft hover:text-brand bg-white"
              }`}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
