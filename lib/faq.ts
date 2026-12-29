// 詳細ページの「よくある質問」。答えはすべて掲載データから作る（データにないことは書かない）。

import { ACCESS } from "@/data/access";
import { type Fest, formatMonthDay, formatYearDates, nextEdition, pastYears } from "@/data/fests";
import { latestLineup, lineupArtists } from "@/data/lineups";
import { currentTickets, nextSale, saleState } from "@/data/tickets";
import { prefFull } from "./lists";

export type Faq = { q: string; a: string };

export function festFaq(f: Fest, today: string): Faq[] {
  const n = nextEdition(f.dates, today);
  const past = pastYears(f.dates, today);
  const out: Faq[] = [];
  out.push({
    q: `${f.name}はいつ開催されますか？`,
    a:
      n.status === "scheduled"
        ? `次回は${formatYearDates(n.dates, n.year, true)}の開催です。${past.length > 0 ? `例年${f.period}に開かれています。` : ""}`
        : `次回の日程はまだ発表されていません。例年${f.period}に開かれています${past[0] ? `（前回は${formatYearDates(f.dates, past[0])}）` : ""}。発表され次第、このページを更新します。`,
  });
  out.push({
    q: `${f.name}の会場はどこですか？`,
    a: `${prefFull(f.pref)}の${f.venue}です。${f.note ? `${f.note}。` : ""}`,
  });
  const t = currentTickets(f.slug, f.dates, today);
  if (t) {
    const open = t.sales.filter((s) => saleState(s, today) === "open");
    out.push({
      q: `${f.name}のチケットはいつ買えますか？`,
      a: `${
        open.length > 0
          ? `${open
              .map(
                (s) =>
                  `${s.name}${s.method ? `（${s.method}）` : ""}を${s.end ? `${formatMonthDay(s.end)}23:59まで` : ""}受け付けています`,
              )
              .join("。")}。`
          : "いま確認できている受付はありません。"
      }${nextSale(t, today) ?? ""}料金は${t.prices[0]}などです。最新の受付状況は公式サイトでご確認ください。`,
    });
  }
  const access = ACCESS[f.slug];
  if (access) {
    out.push({
      q: `${f.name}の会場への行き方は？`,
      a: `${access.join("")}シャトルバスの発着地や料金は年によって変わるため、最新情報は公式サイトでご確認ください。`,
    });
  }
  out.push({
    q: `${f.name}はキャンプができますか？屋内ですか？`,
    a: f.format.includes("キャンプ")
      ? `キャンプができるフェスです（形式：${f.format}）。キャンプ券の有無やテントを張れる場所は、公式サイトでご確認ください。`
      : f.format.includes("屋内")
        ? `屋内の会場が中心のフェスです（形式：${f.format}）。`
        : `野外で開かれるフェスです（形式：${f.format}）。雨具と暑さ対策を用意しておくと安心です。`,
  });
  const l = latestLineup(f.slug);
  if (l) {
    out.push({
      q: `${f.name}にはどんなアーティストが出演しますか？`,
      a: `${l.year}年は${lineupArtists(l).slice(0, 8).join("、")}など${
        n.status === "scheduled" && n.year === String(l.year) ? "の出演が発表されています" : "が出演しました"
      }。全出演者と最新の発表は公式サイトでご確認ください。`,
    });
  }
  out.push({
    q: `${f.name}の近くに泊まるには？`,
    a: `開催日の前後は会場近くの宿が早く埋まります。日程が発表されたら、会場周辺や、行き帰りに便利な駅の近くの宿を早めに探すのがおすすめです。`,
  });
  return out;
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  };
}
