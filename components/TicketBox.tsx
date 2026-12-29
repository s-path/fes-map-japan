"use client";

// チケットの料金と受付期間。締め切りを過ぎた受付は、開いた日の日付で「受付終了」に変わる。

import Link from "next/link";
import { daysBetween, formatMonthDay } from "@/data/fests";
import { currentTickets, nextSale, type Sale, saleState, type Tickets } from "@/data/tickets";
import { enFont } from "@/lib/fonts";
import { useToday } from "./NextDate";

const STATE = {
  open: { label: "受付中", className: "bg-accent text-white" },
  soon: { label: "受付前", className: "bg-ev-blue text-brand" },
  closed: { label: "受付終了", className: "bg-surface text-body" },
} as const;

function StateBadge({ sale, today }: { sale: Sale; today: string }) {
  const s = STATE[saleState(sale, today)];
  return <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-black ${s.className}`}>{s.label}</span>;
}

/** 「1月7日（木）23:59まで（あと9日）」 */
function Deadline({ sale, today }: { sale: Sale; today: string }) {
  const state = saleState(sale, today);
  if (state === "soon") return <>{formatMonthDay(sale.start)}から受付</>;
  if (state === "closed" && sale.end) return <>{formatMonthDay(sale.end)}で終了</>;
  if (!sale.end) return <>締め切りの日時は公式サイトでご確認ください</>;
  const left = daysBetween(today, sale.end);
  return (
    <>
      {formatMonthDay(sale.end)}
      {sale.endTime ?? "23:59"}まで
      <b className="text-accent ml-1.5 font-black">{left === 0 ? "今日が締め切り" : `あと${left}日`}</b>
    </>
  );
}

const checkedLabel = (t: Tickets) =>
  `${t.checkedAt.slice(0, 4)}年${formatMonthDay(t.checkedAt, false)}に公式サイトで確認`;

/** 詳細ページの「チケット」 */
export function TicketBox({ slug, dates, today: initial }: { slug: string; dates: string[]; today: string }) {
  const today = useToday(initial);
  const t = currentTickets(slug, dates, today);
  if (!t) return null;
  const active = t.sales.some((s) => saleState(s, today) !== "closed");
  const next = nextSale(t, today);
  return (
    <div id="ticket" className="shadow-soft rounded-[22px] bg-white px-[26px] py-6">
      <h2 className="text-ink m-0 mb-4 text-lg font-black">{t.year}年のチケット</h2>
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        {t.sales.map((s) => (
          <li key={s.name} className="border-line flex flex-col gap-1 rounded-2xl border px-4 py-3">
            <span className="flex flex-wrap items-center gap-2">
              <StateBadge sale={s} today={today} />
              <b className="text-ink text-[15px] font-black">
                {s.name}
                {s.method ? `（${s.method}）` : ""}
              </b>
            </span>
            <span className="text-sm leading-[1.7]">
              <Deadline sale={s} today={today} />
            </span>
            {s.note && <span className="text-body text-[13px] leading-[1.7]">{s.note}</span>}
          </li>
        ))}
      </ul>
      {(next || !active) && (
        <p className="m-0 mt-3 text-sm leading-[1.8]">
          {next ?? "いま確認できている受付はありません。次の受付は公式サイトでご確認ください。"}
        </p>
      )}
      <h3 className="text-ink m-0 mt-5 mb-2 text-[15px] font-black">料金</h3>
      <ul className="m-0 flex list-disc flex-col gap-1 pl-5 text-[15px] leading-[1.8]">
        {t.prices.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <p className="text-body m-0 mt-3 text-xs leading-relaxed">
        ※{checkedLabel(t)}
        。別に手数料がかかることがあります。売り切れや変更もあるため、申し込む前に公式サイトをご確認ください。
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <a
          className="bg-surface text-brand inline-block rounded-full px-4 py-2 text-sm font-bold no-underline transition hover:-translate-y-0.5"
          href={t.source}
          target="_blank"
          rel="noopener noreferrer"
        >
          公式のチケット案内を見る ↗
        </a>
        <Link
          href="/tickets"
          className="bg-surface text-brand inline-block rounded-full px-4 py-2 text-sm font-bold no-underline transition hover:-translate-y-0.5"
        >
          ほかのフェスの受付を見る →
        </Link>
      </div>
    </div>
  );
}

export type TicketFest = { slug: string; name: string; pref: string; dates: string[]; when: string };

/** 受付中のチケットの一覧（締め切りが近い順）。トップと /tickets で使う */
export function OpenTickets({ fests, today: initial }: { fests: TicketFest[]; today: string }) {
  const today = useToday(initial);
  const rows = fests
    .flatMap((f) => {
      const t = currentTickets(f.slug, f.dates, today);
      return (t?.sales ?? []).filter((s) => saleState(s, today) === "open").map((sale) => ({ f, sale }));
    })
    .sort((a, b) => (a.sale.end ?? "9999").localeCompare(b.sale.end ?? "9999"));
  if (rows.length === 0) {
    return (
      <p className="m-0 text-[15px] leading-[1.8]">
        いま受付中と確認できているチケットはありません。各フェスの公式サイトでご確認ください。
      </p>
    );
  }
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
      {rows.map(({ f, sale }) => (
        <li key={`${f.slug}-${sale.name}`}>
          <Link
            href={`/fes/${f.slug}#ticket`}
            className="shadow-soft hover:shadow-lift flex h-full flex-col gap-1.5 rounded-2xl bg-white px-5 py-4 no-underline transition hover:-translate-y-0.5"
          >
            <span className="text-body text-xs font-bold">
              {f.pref}・{f.when}
            </span>
            <span className={`${enFont(f.name)} text-ink text-[17px] leading-snug font-extrabold`}>{f.name}</span>
            <span className="text-body text-sm font-bold">
              {sale.name}
              {sale.method ? `（${sale.method}）` : ""}
            </span>
            <span className="text-body text-sm">
              <Deadline sale={sale} today={today} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
