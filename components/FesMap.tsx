import Link from "next/link";
import { FESTS, type Fest } from "@/data/fests";
import { MAP_BOX, PREF_LAYOUT, STAGE } from "@/data/mapLayout";
import { MAP_PATHS } from "@/data/mapPaths";

const pct = (v: number, total: number) => `${((v / total) * 100).toFixed(2)}%`;

export function FesMap() {
  const groups = PREF_LAYOUT.map((l) => ({ ...l, fests: FESTS.filter((f) => f.pref === l.pref) })).filter((g) => g.fests.length > 0);
  const lineHeight = (n: number) => 28 + 22 * n;

  return (
    <div className="stage">
      <svg className="leaders" viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} aria-hidden="true">
        <g stroke="#0A74DA" strokeOpacity=".35" strokeWidth="1" fill="#0A74DA" fillOpacity=".5">
          {groups.map((g) => {
            const px = MAP_BOX.x + g.pin[0] * MAP_BOX.scale;
            const py = MAP_BOX.y + g.pin[1] * MAP_BOX.scale;
            const [cx, cy, cw] = g.card;
            const ax = Math.min(Math.max(px, cx), cx + cw);
            const ay = Math.min(Math.max(py, cy), cy + lineHeight(g.fests.length));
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
        className="mapbox"
        style={{
          left: pct(MAP_BOX.x, STAGE.w),
          top: pct(MAP_BOX.y, STAGE.h),
          width: pct(MAP_BOX.w * MAP_BOX.scale, STAGE.w),
          height: pct(MAP_BOX.h * MAP_BOX.scale, STAGE.h),
        }}
      >
        <svg viewBox="0 0 452 532" role="img" aria-label="ロックフェスの開催地を示した日本地図。北海道は左上に配置">
          <defs>
            <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#F3F8FC" />
            </linearGradient>
          </defs>
          <rect x="30" y="30" width="184" height="144" rx="14" fill="none" stroke="#0A74DA" strokeWidth="1" opacity=".25" />
          <text x="32" y="22" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="700" fill="#0A74DA" opacity=".6" letterSpacing="1">HOKKAIDO</text>
          <g fill="url(#land)" stroke="rgba(10,116,218,.18)" strokeWidth="1.2" strokeLinejoin="round" style={{ filter: "drop-shadow(0 18px 28px rgba(10,74,140,.16))" }}>
            {MAP_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </svg>
        {groups.map((g, i) => (
          <PrefPin key={g.pref} pref={g.pref} fests={g.fests} x={g.pin[0]} y={g.pin[1]} delay={0.2 + i * 0.03} />
        ))}
      </div>

      <div className="cos">
        {groups.map((g, i) => (
          <div
            key={g.pref}
            className="co"
            style={{ left: pct(g.card[0], STAGE.w), top: pct(g.card[1], STAGE.h), width: pct(g.card[2], STAGE.w), animationDelay: `${0.4 + i * 0.03}s` }}
          >
            <span className="pf">
              {g.pref}
              <em>{g.fests.length}</em>
            </span>
            {g.fests.map((f) => (
              <Link key={f.slug} className="fn" href={`/fes/${f.slug}`} title={f.name}>
                {f.name}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function PrefPin({ pref, fests, x, y, delay }: { pref: string; fests: Fest[]; x: number; y: number; delay: number }) {
  const multi = fests.length > 1;
  const style = { left: `${((x / 452) * 100).toFixed(1)}%`, top: `${((y / 532) * 100).toFixed(1)}%`, animationDelay: `${delay}s` };
  const dot = <span className="dot">{multi && <span className="n">{fests.length}</span>}</span>;
  if (!multi) {
    return (
      <Link className="pin" href={`/fes/${fests[0].slug}`} style={style} title={`${pref}：${fests[0].name}`}>
        {dot}
      </Link>
    );
  }
  return (
    <span className="pin multi" style={style} title={`${pref}：${fests.map((f) => f.name).join("、")}`}>
      {dot}
    </span>
  );
}
