import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCalendar } from "@/components/AddToCalendar";
import { FavButton } from "@/components/Favs";
import { Footer, Header } from "@/components/Header";
import { LineupBox } from "@/components/LineupBox";
import { NearbyHotels } from "@/components/NearbyHotels";
import { CountdownBadge, NextDateFact } from "@/components/NextDate";
import { TicketBox } from "@/components/TicketBox";
import { ACCESS, mapSearchUrl } from "@/data/access";
import {
  FESTS,
  type Fest,
  formatMonthDay,
  formatYearDates,
  getFest,
  heldWhen,
  LAST_CHECKED,
  nextEdition,
  pastYears,
  waitingYear,
} from "@/data/fests";
import { latestLineup, lineupArtists } from "@/data/lineups";
import { currentTickets } from "@/data/tickets";
import { articlesForFest } from "@/lib/articles";
import { todayJst } from "@/lib/date";
import { faqJsonLd, festFaq } from "@/lib/faq";
import { festFeatures } from "@/lib/features";
import { enFont } from "@/lib/fonts";
import { breadcrumbJsonLd, festEventsJsonLd, toJsonLd } from "@/lib/jsonld";
import { nearbyInCalendar, prefSlug, typesOf } from "@/lib/lists";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return FESTS.map((f) => ({ slug: f.slug }));
}

export const dynamicParams = false;
// 楽天トラベルの宿の一覧を1日1回更新する
export const revalidate = 86400;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const f = getFest(slug);
  if (!f) return {};
  // タイトルに次回の年を入れる。日程が未発表なら「2027の日程は未発表」、毎年ではないフェスは直近の年
  const today = todayJst();
  const n = nextEdition(f.dates, today);
  const waiting = waitingYear(f, today);
  const year = n.status === "scheduled" ? n.year : (f.dates.toSorted().at(-1)?.slice(0, 4) ?? "");
  const what = currentTickets(f.slug, f.dates, today) ? "日程・チケット・アクセス" : "日程・アクセス・会場";
  const title = waiting
    ? `${f.name} ${waiting}の日程は未発表（${f.pref}・例年${f.period}）｜会場・アクセス`
    : `${f.name}${year ? ` ${year}` : ""}（${f.pref}）の${what}`;
  const description = festDescription(f);
  return {
    title,
    description,
    alternates: { canonical: `/fes/${f.slug}` },
    openGraph: { type: "article", url: `/fes/${f.slug}`, title, description },
  };
}

function festDescription(f: Fest) {
  const l = latestLineup(f.slug);
  const who = l ? `${l.year}年は${lineupArtists(l).slice(0, 3).join("、")}らが出演。` : "";
  const today = todayJst();
  const ticket = currentTickets(f.slug, f.dates, today) ? "チケットの料金と受付期間・" : "";
  const what = `日程・${ticket}${l ? "出演者・" : ""}会場・アクセス・周辺の宿`;
  const waiting = waitingYear(f, today);
  const status = waiting
    ? `${waiting}年の日程はまだ発表されていません（${formatMonthDay(LAST_CHECKED, false)}確認）。`
    : "";
  return `${status}${f.name}は${heldWhen(f, today)}に${f.pref}の${f.venue}で開催されるロックフェスです。${who}${what}をまとめています。`;
}

const WRAP = "mx-auto max-w-[1280px] px-4 sm:px-10";
const LINK_BTN =
  "inline-block rounded-full bg-surface px-4 py-2 text-sm font-bold text-brand no-underline transition hover:-translate-y-0.5";
const BOX = "rounded-[22px] bg-white px-[26px] py-6 shadow-soft";

export default async function FestPage({ params }: Props) {
  const { slug } = await params;
  const f = getFest(slug);
  if (!f) notFound();

  const access = ACCESS[f.slug];
  const guides = articlesForFest(f.slug, f.format);
  const near = FESTS.filter((x) => x.region === f.region && x.slug !== f.slug).slice(0, 5);
  const today = todayJst();
  const facts = [
    {
      label: "次回の開催日",
      // 次回を曜日つきで出し、終わった年は小さく添える
      value: <NextDateFact dates={f.dates} period={f.period} today={today} />,
    },
    { label: "会場", value: f.venue },
    { label: "形式", value: f.format },
    {
      label: "最終確認",
      value: `${Number(LAST_CHECKED.slice(0, 4))}年${Number(LAST_CHECKED.slice(5, 7))}月${Number(LAST_CHECKED.slice(8, 10))}日`,
    },
  ];
  const faqs = festFaq(f, today);
  const features = festFeatures(f);
  const calendarNear = nearbyInCalendar(f);
  const past = pastYears(f.dates, today);
  const tags = [
    { label: f.pref, href: `/area/${prefSlug(f.pref)}` },
    { label: f.format, href: typesOf(f)[0] ? `/type/${typesOf(f)[0].slug}` : undefined },
    { label: `規模：${f.size}`, href: undefined },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: 自前のデータから作る構造化データ（< はエスケープ済み）
        dangerouslySetInnerHTML={{
          __html: toJsonLd([...festEventsJsonLd(f, festDescription(f), today), breadcrumbJsonLd(f), faqJsonLd(faqs)]),
        }}
      />
      <Header />
      <nav className={`${WRAP} pt-5 text-[13px]`} aria-label="パンくず">
        <Link href="/" className="no-underline">
          トップ
        </Link>{" "}
        ／{" "}
        <Link href="/#area" className="no-underline">
          {f.region}
        </Link>{" "}
        ／ {f.name}
      </nav>

      <section className={`${WRAP} mt-5`}>
        <div className="bg-brand relative overflow-hidden rounded-[22px] px-[22px] py-7 text-white sm:rounded-[28px] sm:p-12">
          <div className="mb-4 flex flex-wrap gap-2">
            {tags.map((t) =>
              t.href ? (
                <Link
                  key={t.label}
                  href={t.href}
                  className="bg-lemon text-body hover:text-brand rounded-full px-3 py-1 text-[13px] font-black no-underline"
                >
                  {t.label}
                </Link>
              ) : (
                <span key={t.label} className="bg-lemon text-body rounded-full px-3 py-1 text-[13px] font-black">
                  {t.label}
                </span>
              ),
            )}
            <CountdownBadge dates={f.dates} today={today} />
          </div>
          <h1
            className={`animate-pop ${enFont(f.name)} m-0 mb-3.5 text-[32px] leading-[1.1] font-black tracking-tight sm:text-[52px]`}
          >
            {f.name}
          </h1>
          <p className="m-0 mb-[22px] max-w-[560px] text-base leading-[1.8]">
            {heldWhen(f, today)}に{f.pref}の{f.venue}で開催されるロックフェス。
            {f.note ? `${f.note}。` : ""}
          </p>
          {features.length > 0 && (
            <ul className="m-0 mb-[22px] flex list-none flex-wrap gap-2 p-0" aria-label="このフェスの特徴">
              {features.map((x) => (
                <li key={x} className="rounded-full bg-white/15 px-3 py-1 text-[13px] font-bold ring-1 ring-white/40">
                  {x}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap items-center gap-3">
            {f.url && (
              <a
                className="text-brand inline-block rounded-full bg-white px-[26px] py-3.5 text-[15px] font-bold no-underline transition hover:-translate-y-0.5"
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                公式サイトを見る ↗
              </a>
            )}
            <FavButton slug={f.slug} name={f.name} variant="pill" />
          </div>
        </div>
      </section>

      <div className={`${WRAP} mt-6 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4`}>
        {facts.map((x) => (
          <div key={x.label} className="shadow-soft rounded-[18px] bg-white px-5 py-[18px]">
            <small className="text-muted mb-1.5 block text-xs font-bold">{x.label}</small>
            <b className="text-ink text-base">{x.value}</b>
            {x.label === "次回の開催日" && (
              <AddToCalendar slug={f.slug} name={f.name} venue={f.venue} dates={f.dates} today={today} />
            )}
          </div>
        ))}
      </div>

      <div className={`${WRAP} mt-6 grid grid-cols-1 items-start gap-5 lg:grid-cols-[2fr_1fr]`}>
        <div className="flex flex-col gap-5">
          <TicketBox slug={f.slug} dates={f.dates} today={today} />
          <LineupBox fest={f} />
          <div className={BOX}>
            <h2 className="text-ink m-0 mb-3 text-lg font-black">アクセス</h2>
            <p className="text-muted m-0 mb-3 text-[13px]">
              会場：{f.venue}（{f.pref}）
            </p>
            {access ? (
              <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-[1.8]">
                {access.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ) : (
              <p className="m-0 text-[15px] leading-[1.8]">
                会場までの行き方（電車・シャトルバス・駐車場）は、公式サイトのアクセス情報をご確認ください。
              </p>
            )}
            <iframe
              title={`${f.venue}の地図`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(`${f.venue} ${f.pref}`)}&output=embed&hl=ja`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-line mt-4 block h-[280px] w-full rounded-2xl border"
            />
            <p className="text-muted m-0 mt-3 text-xs leading-relaxed">
              ※主に2026年開催時の情報です。シャトルバスの発着地・料金・駐車場は年によって変わるため、最新情報は必ず公式サイトでご確認ください。
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                className={LINK_BTN}
                href={mapSearchUrl(`${f.venue} ${f.pref}`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                会場の地図を見る ↗
              </a>
              {f.url && (
                <a className={LINK_BTN} href={f.url} target="_blank" rel="noopener noreferrer">
                  公式サイトで確認 ↗
                </a>
              )}
            </div>
          </div>
          <NearbyHotels fest={f} />
          <div className={BOX}>
            <h2 className="text-ink m-0 mb-3 text-lg font-black">よくある質問</h2>
            <dl className="m-0 flex flex-col gap-4">
              {faqs.map((x) => (
                <div key={x.q}>
                  <dt className="text-ink text-[15px] font-black">Q. {x.q}</dt>
                  <dd className="m-0 mt-1 text-[15px] leading-[1.8]">{x.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <aside className="flex flex-col gap-5">
          {guides.length > 0 && (
            <div className={BOX}>
              <h2 className="text-ink m-0 mb-3 text-lg font-black">準備ガイド</h2>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {guides.map((g) => (
                  <li key={g.url}>
                    <Link href={g.url} className="text-brand text-[15px] font-bold">
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {past.length > 0 && (
            <div className={BOX}>
              <h2 className="text-ink m-0 mb-3 text-lg font-black">これまでの開催</h2>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[15px]">
                {past.map((y) => (
                  <li key={y}>
                    {formatYearDates(f.dates, y)}
                    <small className="text-muted ml-1.5 text-xs">終了</small>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link href={`/compare?f=${f.slug}`} className={`${BOX} text-brand block text-[15px] font-black no-underline`}>
            ほかのフェスと比べる →
          </Link>
          <div className={BOX}>
            <h2 className="text-ink m-0 mb-3 text-lg font-black">日程が近いフェス</h2>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {calendarNear.map((x) => (
                <li key={x.slug}>
                  <Link href={`/fes/${x.slug}`} className="text-ink font-bold no-underline">
                    {x.name}
                    <small className="text-muted block text-xs font-medium">
                      {x.pref}・{x.period}
                    </small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={BOX}>
            <h2 className="text-ink m-0 mb-3 text-lg font-black">{f.region}のほかのフェス</h2>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {near.map((x) => (
                <li key={x.slug}>
                  <Link href={`/fes/${x.slug}`} className="text-ink font-bold no-underline">
                    {x.name}
                    <small className="text-muted block text-xs font-medium">
                      {x.pref}・{x.period}
                    </small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <Footer />
    </>
  );
}
