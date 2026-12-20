import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/Article";
import { articlesOf, getArticle } from "@/lib/articles";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articlesOf("feature").map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle("feature", (await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: a.url },
    openGraph: { type: "article", url: a.url, title: a.title, description: a.description },
  };
}

export default async function Page({ params }: Props) {
  const a = getArticle("feature", (await params).slug);
  if (!a) notFound();
  return <ArticleView article={a} />;
}
