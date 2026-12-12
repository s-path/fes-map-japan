import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-inter" });
const noto = Noto_Sans_JP({ subsets: ["latin"], weight: ["400", "500", "700", "900"], variable: "--font-noto" });

export const metadata: Metadata = {
  title: "FES MAP JAPAN | 全国ロックフェスマップ",
  description:
    "北海道から九州まで、全国のロックフェスを地図とカレンダーで探せるサイト。日程・会場・アクセス情報をまとめています。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${inter.variable} ${noto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
