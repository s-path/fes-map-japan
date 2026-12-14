import type { Metadata } from "next";
import { Inter, Kavoon, Noto_Sans_JP } from "next/font/google";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-inter" });
// 英字だけの見出し・ロゴ・フェス名に使う（Kavoon は 400 のみ）
const kavoon = Kavoon({ subsets: ["latin"], weight: "400", variable: "--font-kavoon" });
const noto = Noto_Sans_JP({ subsets: ["latin"], weight: ["400", "500", "700", "900"], variable: "--font-noto" });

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
    <html lang="ja" className={`${inter.variable} ${kavoon.variable} ${noto.variable}`}>
      <body>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
