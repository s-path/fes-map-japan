import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/Header";
import { FESTS, formatDates, getFest } from "@/data/fests";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return FESTS.map((f) => ({ slug: f.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const f = getFest(slug);
  if (!f) return {};
  return {
    title: `${f.name}（${f.pref}）の日程・会場 | FES MAP JAPAN`,
    description: `${f.name}は例年${f.period}に${f.pref}の${f.venue}で開催されるロックフェスです。日程・会場・形式をまとめています。`,
  };
}

export default async function FestPage({ params }: Props) {
  const { slug } = await params;
  const f = getFest(slug);
  if (!f) notFound();

  const near = FESTS.filter((x) => x.region === f.region && x.slug !== f.slug).slice(0, 5);

  return (
    <>
      <Header />
      <nav className="crumb" aria-label="パンくず">
        <Link href="/">トップ</Link> ／ <Link href="/#area">{f.region}</Link> ／ {f.name}
      </nav>

      <section className="dhero">
        <div className="dhero-in">
          <div>
            <div className="tags">
              <span className="tag">{f.pref}</span>
              <span className="tag">{f.format}</span>
              <span className="tag">規模：{f.size}</span>
            </div>
            <h1>{f.name}</h1>
            <p>
              例年{f.period}に{f.pref}の{f.venue}で開催されるロックフェス。
              {f.note ? `${f.note}。` : ""}
            </p>
            {f.url && (
              <a className="btn btn-w" href={f.url} target="_blank" rel="noopener noreferrer">
                公式サイトを見る ↗
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="facts">
        <div className="fact">
          <small>開催日</small>
          <b>{formatDates(f)}</b>
        </div>
        <div className="fact">
          <small>会場</small>
          <b>{f.venue}</b>
        </div>
        <div className="fact">
          <small>形式</small>
          <b>{f.format}</b>
        </div>
        <div className="fact">
          <small>最終確認</small>
          <b>2026年12月</b>
        </div>
      </div>

      <div className="dgrid">
        <div>
          <div className="box">
            <h2>アクセス</h2>
            <p>会場までの行き方（電車・シャトルバス・駐車場）は準備中です。最新情報は公式サイトをご確認ください。</p>
          </div>
          <div className="box">
            <h2>周辺の宿</h2>
            <p>会場周辺の宿の情報は準備中です。</p>
          </div>
        </div>
        <aside className="box">
          <h2>{f.region}のほかのフェス</h2>
          <ul className="near">
            {near.map((x) => (
              <li key={x.slug}>
                <Link href={`/fes/${x.slug}`}>
                  {x.name}
                  <small>
                    {x.pref}・{x.period}
                  </small>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <Footer />
    </>
  );
}
