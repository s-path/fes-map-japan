import Link from "next/link";
import type { Fest } from "@/data/fests";
import { creditNames, latestLineup } from "@/data/lineups";
import { artistSlug } from "@/lib/lists";

const WEEK = ["日", "月", "火", "水", "木", "金", "土"];
function dayLabel(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日（${WEEK[d.getUTCDay()]}）`;
}

/** 主な出演者。出演日ごとに並べる */
export function LineupBox({ fest: f }: { fest: Fest }) {
  const l = latestLineup(f.slug);
  if (!l) return null;
  return (
    <div className="shadow-soft rounded-[22px] bg-white px-[26px] py-6">
      <h2 className="text-ink m-0 mb-4 text-lg font-black">{l.year}年の主な出演者</h2>
      <div className="flex flex-col gap-4">
        {l.days.map((d) => (
          <div key={d.day ?? "all"}>
            {d.day && <p className="text-accent m-0 mb-2 text-[13px] font-black">{dayLabel(d.day)}</p>}
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {d.artists.map((a) => (
                <li key={a}>
                  <Link
                    href={`/artist/${artistSlug(creditNames(a)[0])}`}
                    className="bg-surface text-ink hover:text-brand inline-block rounded-full px-3 py-1 text-sm font-bold no-underline"
                  >
                    {a}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-muted m-0 mt-4 text-xs leading-relaxed">
        ※主な出演者の一部です
        {l.days.some((d) => !d.day) ? "（出演日は公式サイトでご確認ください）" : ""}
        。出演者の変更やキャンセルもあるため、全出演者と最新情報は公式サイトでご確認ください。（
        <a
          href={l.source}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline underline-offset-2"
        >
          出典
        </a>
        ）
      </p>
    </div>
  );
}
