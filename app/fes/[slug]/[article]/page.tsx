import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/Article";
import { articlesOf, getArticle } from "@/lib/articles";

type Props = { params: Promise<{ slug: string; article: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articlesOf("fes").map((a) => ({ slug: a.fest as string, article: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const a = getArticle("fes", p.article, p.slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: a.url },
    openGraph: { type: "article", url: a.url, title: a.title, description: a.description },
  };
}

export default async function Page({ params }: Props) {
  const p = await params;
  const a = getArticle("fes", p.article, p.slug);
  if (!a) notFound();
  return <ArticleView article={a} />;
}
