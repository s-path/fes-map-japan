// 記事（content/ 以下の .mdx ファイル）を読み込む。1記事＝1ファイル。書き方は README の「記事の書き方」を参照。
//
//   content/guide/<slug>.mdx          → /guide/<slug>           準備ガイド（持ち物・服装など、フェス全般）
//   content/fes/<フェス>/<slug>.mdx   → /fes/<フェス>/<slug>    フェス別ガイド（詳細ページの下にぶら下げる）
//   content/news/<slug>.mdx           → /news/<slug>            速報（出演者・日程の発表など）
//   content/feature/<slug>.mdx        → /feature/<slug>         まとめ・特集

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { getFest } from "@/data/fests";

export type ArticleKind = "guide" | "fes" | "news" | "feature";

export const KIND_LABEL: Record<ArticleKind, string> = {
  guide: "準備ガイド",
  fes: "フェス別ガイド",
  news: "速報",
  feature: "特集",
};

export type Article = {
  kind: ArticleKind;
  slug: string;
  /** フェス別ガイドが属するフェス（kind が fes のときだけ） */
  fest?: string;
  url: string;
  title: string;
  description: string;
  /** 関係するフェス（詳細ページからリンクする） */
  fests: string[];
  /** 形式でまとめて関連付けるとき（フェスの形式にこの文字が含まれていれば関連付ける） */
  formats: string[];
  /** 関連記事に出す優先度（大きいほど上。省略すると 0） */
  weight: number;
  publishedAt: string;
  updatedAt: string;
  /** 本文（MDX） */
  body: string;
};

const ROOT = path.join(process.cwd(), "content");
const SLUG = /^[a-z0-9][a-z0-9-]*$/;

const day = (v: unknown, file: string, key: string): string => {
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error(`${file}: ${key} は YYYY-MM-DD で書いてください`);
  return s;
};
const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);

function load(kind: ArticleKind, file: string, fest?: string): Article | undefined {
  const rel = path.relative(ROOT, file);
  const slug = path.basename(file, ".mdx");
  if (!SLUG.test(slug)) throw new Error(`${rel}: ファイル名は半角の小文字・数字・ハイフンにしてください`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  if (data.draft === true) return undefined; // draft: true の記事は公開しない
  for (const key of ["title", "description"]) {
    if (typeof data[key] !== "string" || !data[key]) throw new Error(`${rel}: ${key} がありません`);
  }
  const fests = [...new Set([...(fest ? [fest] : []), ...list(data.fests)])];
  for (const f of fests) if (!getFest(f)) throw new Error(`${rel}: fests の「${f}」は data/fests.ts にありません`);
  const publishedAt = day(data.publishedAt, rel, "publishedAt");
  return {
    kind,
    slug,
    fest,
    url: kind === "fes" ? `/fes/${fest}/${slug}` : `/${kind}/${slug}`,
    title: data.title,
    description: data.description,
    fests,
    formats: list(data.formats),
    weight: typeof data.weight === "number" ? data.weight : 0,
    publishedAt,
    updatedAt: data.updatedAt ? day(data.updatedAt, rel, "updatedAt") : publishedAt,
    body: content,
  };
}

const mdxFiles = (dir: string) =>
  fs.existsSync(dir)
    ? fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((e) => e.isFile() && e.name.endsWith(".mdx"))
        .map((e) => path.join(dir, e.name))
    : [];

let cache: Article[] | undefined;

/** すべての記事（新しい順） */
export function allArticles(): Article[] {
  if (cache) return cache;
  const out: (Article | undefined)[] = [];
  for (const kind of ["guide", "news", "feature"] as const) {
    out.push(...mdxFiles(path.join(ROOT, kind)).map((f) => load(kind, f)));
  }
  const fesDir = path.join(ROOT, "fes");
  if (fs.existsSync(fesDir)) {
    for (const e of fs.readdirSync(fesDir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      if (!getFest(e.name)) throw new Error(`content/fes/${e.name}: このフェスは data/fests.ts にありません`);
      out.push(...mdxFiles(path.join(fesDir, e.name)).map((f) => load("fes", f, e.name)));
    }
  }
  cache = out
    .filter((a): a is Article => Boolean(a))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
  return cache;
}

export const articlesOf = (kind: ArticleKind) => allArticles().filter((a) => a.kind === kind);

export const getArticle = (kind: ArticleKind, slug: string, fest?: string) =>
  allArticles().find((a) => a.kind === kind && a.slug === slug && (kind !== "fes" || a.fest === fest));

/** 詳細ページに出す記事。このフェスのガイド → このフェスに触れている記事 → 形式が合う準備ガイド の順 */
export function articlesForFest(slug: string, format: string, max = 4): Article[] {
  const all = allArticles();
  const own = all.filter((a) => a.kind === "fes" && a.fest === slug);
  const direct = all.filter((a) => !own.includes(a) && a.fests.includes(slug));
  const byFormat = all
    .filter((a) => a.kind === "guide" && !a.fests.includes(slug) && a.formats.some((x) => format.includes(x)))
    .sort((a, b) => b.weight - a.weight);
  return [...own, ...direct, ...byFormat].slice(0, max);
}

/** 記事の下に出す「ほかの記事」。同じフェス・同じ種類を優先する */
export function relatedArticles(a: Article, max = 5): Article[] {
  const score = (x: Article) =>
    (x.fests.some((f) => a.fests.includes(f)) ? 2 : 0) + (x.kind === a.kind ? 1 : 0) + (x.kind === "guide" ? 0.5 : 0);
  return allArticles()
    .filter((x) => x.url !== a.url)
    .sort((x, y) => score(y) - score(x))
    .slice(0, max);
}

/** 一覧ページに出す、そのフェスたちに関係する記事（特集 → フェス別ガイドの順） */
export function articlesForFests(slugs: string[], max = 6): Article[] {
  const rank = (a: Article) => (a.kind === "feature" || a.kind === "news" ? 0 : 1);
  return allArticles()
    .filter((a) => a.kind !== "guide" && a.fests.some((f) => slugs.includes(f)))
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, max);
}

/** トップに出す記事。特集と速報 → 開催が近いフェスのガイド（1フェス1本）→ 準備ガイド の順 */
export function homeArticles(today: string, max = 9): Article[] {
  const all = allArticles();
  const top = all.filter((a) => a.kind === "feature" || a.kind === "news").slice(0, 3);
  const nextDay = (slug?: string) =>
    getFest(slug ?? "")
      ?.dates.filter((d) => d >= today)
      .sort()[0] ?? "9999";
  const byFest = new Map<string, Article>();
  for (const a of all) if (a.kind === "fes" && a.fest && !byFest.has(a.fest)) byFest.set(a.fest, a);
  const fes = [...byFest.values()].sort((a, b) => nextDay(a.fest).localeCompare(nextDay(b.fest))).slice(0, 3);
  const guides = all.filter((a) => a.kind === "guide").sort((a, b) => b.weight - a.weight);
  return [...top, ...fes, ...guides].slice(0, max);
}
