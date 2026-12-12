import { mapSearchUrl } from "@/data/access";
import type { Fest } from "@/data/fests";
import { type Hotel, nearbyHotels } from "@/lib/hotels";

const yen = (n: number) => n.toLocaleString("ja-JP");
const LINK_BTN =
  "inline-block rounded-full bg-surface px-4 py-2 text-sm font-bold text-brand no-underline transition hover:-translate-y-0.5";

/** 詳細ページの「周辺の宿」。楽天トラベルのアフィリエイトリンク。取れなければ地図で探すリンクだけを出す */
export async function NearbyHotels({ fest: f }: { fest: Fest }) {
  const hotels = await nearbyHotels(f);
  const mapLink = (
    <a className={LINK_BTN} href={mapSearchUrl(`${f.venue} 周辺 ホテル`)} target="_blank" rel="noopener noreferrer">
      会場周辺の宿を地図で探す ↗
    </a>
  );

  return (
    <div className="shadow-soft rounded-[22px] bg-white px-[26px] py-6">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-ink m-0 text-lg font-black">周辺の宿</h2>
        {hotels.length > 0 && (
          <span className="text-muted bg-surface rounded-full px-2 py-0.5 text-[11px] font-bold">PR</span>
        )}
      </div>
      {hotels.length === 0 ? (
        <>
          <p className="m-0 text-[15px] leading-[1.8]">
            開催日の周辺は宿が早く埋まります。日程が決まったら、会場近くの宿を早めに探しておくのがおすすめです。
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">{mapLink}</div>
        </>
      ) : (
        <>
          <p className="m-0 mb-4 text-[15px] leading-[1.8]">
            開催日の周辺は宿が早く埋まります。会場の近くや、行き帰りに便利な駅の近くの宿です。
          </p>
          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
            {hotels.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </ul>
          <p className="text-muted m-0 mt-3 text-xs leading-relaxed">
            楽天トラベルの情報です。料金は1泊あたりの目安の最安値（税込）で、日程や人数によって変わります。リンク先で予約すると、当サイトに紹介料が入ることがあります。
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">{mapLink}</div>
        </>
      )}
    </div>
  );
}

function HotelCard({ hotel: h }: { hotel: Hotel }) {
  return (
    <li>
      <a
        href={h.url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="group bg-surface flex h-full gap-3 rounded-2xl p-3 no-underline transition hover:-translate-y-0.5"
      >
        {h.thumbnail ? (
          // 楽天の画像サーバーの小さなサムネイルをそのまま表示する
          // biome-ignore lint/performance/noImgElement: 外部の小さなサムネイルのため next/image を使わない
          <img
            src={h.thumbnail}
            alt=""
            width={88}
            height={88}
            loading="lazy"
            className="h-22 w-22 shrink-0 rounded-xl bg-white object-cover"
          />
        ) : (
          <span className="h-22 w-22 shrink-0 rounded-xl bg-white" aria-hidden="true" />
        )}
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-ink line-clamp-2 text-sm font-bold group-hover:underline">{h.name}</span>
          {h.reviewAverage ? (
            <span className="text-muted text-xs">
              <span className="text-[#F2C200]" aria-hidden="true">
                ★
              </span>{" "}
              {h.reviewAverage.toFixed(2)}
              {h.reviewCount ? `（${yen(h.reviewCount)}件）` : ""}
            </span>
          ) : null}
          {h.minCharge ? (
            <span className="text-ink text-sm font-bold tabular-nums">
              {yen(h.minCharge)}円〜<span className="text-muted text-xs font-normal"> /泊</span>
            </span>
          ) : null}
          {h.access && <span className="text-muted line-clamp-1 text-xs">{h.access}</span>}
          <span className="text-brand mt-auto text-xs font-bold">
            楽天トラベルで見る ↗<span className="sr-only">（新しいタブで開く）</span>
          </span>
        </span>
      </a>
    </li>
  );
}
