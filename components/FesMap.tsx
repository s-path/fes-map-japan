import Link from "next/link";
import type { CSSProperties } from "react";
import { FESTS, type Fest } from "@/data/fests";
import { MAP_BOX, PREF_LAYOUT, STAGE } from "@/data/mapLayout";
import { MAP_PATHS } from "@/data/mapPaths";
import { PrefPinMenu } from "./PrefPinMenu";

const pct = (v: number, total: number) => `${((v / total) * 100).toFixed(2)}%`;
/** PCで並べるカードの高さ（ステージ座標）。リード線の終点を決めるのに使う */
const cardHeight = (n: number) => 28 + 22 * n;

export function FesMap() {
  const groups = PREF_LAYOUT.map((l) => ({ ...l, fests: FESTS.filter((f) => f.pref === l.pref) })).filter(
    (g) => g.fests.length > 0,
  );

  // PCではCSS変数で位置を渡し、lg: のときだけ絶対配置にする
  const mapBoxVars = {
    "--x": pct(MAP_BOX.x, STAGE.w),
    "--y": pct(MAP_BOX.y, STAGE.h),
    "--w": pct(MAP_BOX.w * MAP_BOX.scale, STAGE.w),
    "--h": pct(MAP_BOX.h * MAP_BOX.scale, STAGE.h),
  } as CSSProperties;

  return (
    <div className="relative mx-auto flex max-w-[1360px] flex-col gap-5 lg:@container lg:block lg:aspect-[1280/900]">
      <svg
        className="pointer-events-none absolute inset-0 hidden size-full lg:block"
        viewBox={`0 0 ${STAGE.w} ${STAGE.h}`}
        aria-hidden="true"
      >
        <g stroke="#0A74DA" strokeOpacity=".35" strokeWidth="1" fill="#0A74DA" fillOpacity=".5">
          {groups.map((g) => {
            const px = MAP_BOX.x + g.pin[0] * MAP_BOX.scale;
            const py = MAP_BOX.y + g.pin[1] * MAP_BOX.scale;
            const [cx, cy, cw] = g.card;
            const ax = Math.min(Math.max(px, cx), cx + cw);
            const ay = Math.min(Math.max(py, cy), cy + cardHeight(g.fests.length));
            return (
              <g key={g.pref}>
                <line x1={px} y1={py} x2={ax} y2={ay} />
                <circle cx={ax} cy={ay} r="2.5" />
              </g>
            );
          })}
        </g>
      </svg>

      <div
        className="relative mx-auto aspect-[452/532] w-full max-w-[560px] lg:absolute lg:top-(--y) lg:left-(--x) lg:aspect-auto lg:h-(--h) lg:w-(--w) lg:max-w-none"
        style={mapBoxVars}
      >
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 452 532"
          role="img"
          aria-label="ロックフェスの開催地を示した日本地図。北海道は左上に配置"
        >
          <defs>
            <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#F3F8FC" />
            </linearGradient>
          </defs>
          <rect
            x="30"
            y="30"
            width="184"
            height="144"
            rx="14"
            fill="none"
            stroke="#0A74DA"
            strokeWidth="1"
            opacity=".25"
          />
          <text
            x="32"
            y="22"
            fontFamily="Inter, sans-serif"
            fontSize="11"
            fontWeight="700"
            fill="#0A74DA"
            opacity=".6"
            letterSpacing="1"
          >
            HOKKAIDO
          </text>
          <g
            fill="url(#land)"
            stroke="rgba(10,116,218,.18)"
            strokeWidth="1.2"
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 18px 28px rgba(10,74,140,.16))" }}
          >
            {MAP_PATHS.map((d) => (
              <path key={d.slice(0, 24)} d={d} />
            ))}
          </g>
        </svg>
        {groups.map((g, i) => (
          <PrefPin
            key={g.pref}
            no={i + 1}
            pref={g.pref}
            fests={g.fests}
            x={g.pin[0]}
            y={g.pin[1]}
            delay={0.2 + i * 0.03}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-2.5 lg:contents">
        {groups.map((g, i) => (
          <div
            key={g.pref}
            className="animate-pop shadow-soft hover:shadow-lift flex flex-col gap-1 rounded-[14px] bg-white/92 px-3 py-2.5 transition-shadow sm:px-3.5 sm:py-3 lg:absolute lg:top-(--y) lg:left-(--x) lg:w-(--w) lg:gap-[0.2cqw] lg:rounded-[0.9cqw] lg:px-[0.8cqw] lg:pt-[0.55cqw] lg:pb-[0.65cqw]"
            style={
              {
                "--x": pct(g.card[0], STAGE.w),
                "--y": pct(g.card[1], STAGE.h),
                "--w": pct(g.card[2], STAGE.w),
                animationDelay: `${0.4 + i * 0.03}s`,
              } as CSSProperties
            }
          >
            <span className="text-muted flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] lg:gap-[0.4cqw] lg:text-[0.82cqw]">
              <NoBadge no={i + 1} />
              {g.pref}
              <em className="text-brand ml-auto not-italic">{g.fests.length}フェス</em>
            </span>
            {g.fests.map((f) => (
              <Link
                key={f.slug}
                href={`/fes/${f.slug}`}
                title={f.name}
                className="font-en text-ink text-[13px] leading-[1.45] font-extrabold tracking-[-0.01em] no-underline sm:text-[15px] lg:truncate lg:text-[1.08cqw]"
              >
                {f.name}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** 地図のピンとカードで同じ番号を出し、どのピンがどのカードかを分かるようにする */
function NoBadge({ no }: { no: number }) {
  return (
    <span className="bg-accent font-en grid size-[18px] shrink-0 place-items-center rounded-full text-[10px] leading-none font-extrabold tracking-normal text-white lg:size-[max(16px,1.3cqw)] lg:text-[max(9px,0.72cqw)]">
      {no}
    </span>
  );
}

function PrefPin({
  no,
  pref,
  fests,
  x,
  y,
  delay,
}: {
  no: number;
  pref: string;
  fests: Fest[];
  x: number;
  y: number;
  delay: number;
}) {
  const multi = fests.length > 1;
  const style = {
    left: `${((x / 452) * 100).toFixed(1)}%`,
    top: `${((y / 532) * 100).toFixed(1)}%`,
    animationDelay: `${delay}s`,
  };
  const dot = (
    <span className="bg-accent shadow-pin after:animate-ring after:bg-accent/20 group-hover:bg-brand relative grid size-5 place-items-center rounded-full border-2 border-white transition-transform group-hover:scale-125 after:absolute after:-inset-[5px] after:-z-10 after:rounded-full after:content-[''] lg:size-[1.6cqw] lg:min-h-[18px] lg:min-w-[18px]">
      <span className="font-en text-[10px] leading-none font-extrabold text-white lg:text-[max(10px,0.8cqw)]">
        {no}
      </span>
    </span>
  );
  const cls = "group absolute -translate-x-1/2 -translate-y-1/2 animate-drop no-underline";
  if (!multi) {
    return (
      <Link
        className={cls}
        href={`/fes/${fests[0].slug}`}
        style={style}
        title={`${no}. ${pref}：${fests[0].name}`}
        aria-label={`${no}. ${pref}：${fests[0].name}`}
      >
        {dot}
      </Link>
    );
  }
  return (
    <PrefPinMenu
      no={no}
      pref={pref}
      items={fests.map((f) => ({ slug: f.slug, name: f.name, period: f.period }))}
      style={style}
      alignRight={x > 452 / 2}
      className={cls}
    >
      {dot}
    </PrefPinMenu>
  );
}
