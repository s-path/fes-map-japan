// OGP画像（1200×630）の共通の見た目。app/opengraph-image.tsx と app/fes/[slug]/opengraph-image.tsx から使う。
// 日本語フォントは assets/og のサブセット（scripts/build-og-font.py で作る）。

import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

const C = {
  brand: "#0A74DA",
  lemon: "#FFE94D",
  accent: "#E0226C",
  sky: "#BEE7FF",
  ink: "#2E3E52",
  body: "#5A6A7E",
  muted: "#8796A8",
};

async function font() {
  return readFile(path.join(process.cwd(), "assets/og/NotoSansJP-Black-subset.otf"));
}

function Pin({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label="ピン">
      <path
        d="M12 2c-4.1 0-7.5 3.3-7.5 7.4 0 5.4 6.3 11.6 6.9 12.1.3.3.9.3 1.2 0 .6-.5 6.9-6.7 6.9-12.1C19.5 5.3 16.1 2 12 2z"
        fill={C.accent}
      />
      <circle cx="12" cy="9.4" r="3" fill="#fff" />
    </svg>
  );
}

/** 文字数に合わせてタイトルの大きさを決める（長いフェス名でも2行に収める） */
function titleSize(title: string) {
  const chars = [...title];
  const len = chars.reduce((n, c) => n + (c.charCodeAt(0) > 0xff ? 2 : 1.15), 0);
  // 日本語が多いタイトルは途中で折り返すと読みにくいので、1行に収まる大きさにする
  const wide = chars.filter((c) => c.charCodeAt(0) > 0xff).length;
  if (wide * 2 > chars.length) return Math.min(104, Math.floor(1900 / len));
  if (len <= 18) return 104;
  if (len <= 26) return 88;
  if (len <= 36) return 72;
  return 60;
}

export async function ogImage({
  kicker,
  title,
  lines,
  badge,
}: {
  kicker: string;
  title: string;
  lines: string[];
  badge?: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: `linear-gradient(160deg, ${C.sky} 0%, #E6F5FF 55%, #FFFFFF 100%)`,
        padding: 48,
        fontFamily: "NotoJP",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Pin size={44} />
          <span style={{ fontSize: 34, color: C.brand, letterSpacing: -0.5 }}>FES MAP JAPAN</span>
        </div>
        {badge && (
          <span
            style={{
              fontSize: 26,
              color: C.ink,
              background: C.lemon,
              borderRadius: 999,
              padding: "8px 24px",
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <div
        style={{
          flex: 1,
          marginTop: 32,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#fff",
          borderRadius: 36,
          padding: "40px 56px",
          boxShadow: "0 14px 30px rgba(40,70,110,.16)",
        }}
      >
        <span style={{ fontSize: 28, color: C.accent }}>{kicker}</span>
        <span
          style={{
            marginTop: 8,
            fontSize: titleSize(title),
            lineHeight: 1.12,
            color: C.ink,
            letterSpacing: -1,
          }}
        >
          {title}
        </span>
        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 6 }}>
          {lines.map((l) => (
            <span key={l} style={{ fontSize: 30, color: C.body }}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>,
    { ...OG_SIZE, fonts: [{ name: "NotoJP", data: await font(), weight: 900, style: "normal" }] },
  );
}
