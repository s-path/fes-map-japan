import type { Metadata } from "next";
import { Inter, Kavoon, Noto_Sans_JP, Sawarabi_Gothic } from "next/font/google";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// weight を省くと可変フォント1本になり、@font-face が太さの数だけ増えない（最初に読むCSSが軽くなる）
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// 英字だけの見出し・ロゴ・フェス名に使う（Kavoon は 400 のみ）
const kavoon = Kavoon({ subsets: ["latin"], weight: "400", variable: "--font-kavoon" });
// 日本語の本文・見出しに使う（さわらびゴシックは 400 のみ）
const sawarabi = Sawarabi_Gothic({ subsets: ["latin"], weight: "400", variable: "--font-sawarabi" });
// さわらびゴシックにない字（氣・團など）の予備
const noto = Noto_Sans_JP({ subsets: ["latin"], variable: "--font-noto", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | 全国ロックフェスマップ`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: SITE_NAME,
    url: "/",
    title: `${SITE_NAME} | 全国ロックフェスマップ`,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${inter.variable} ${kavoon.variable} ${sawarabi.variable} ${noto.variable}`}>
      <body>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
