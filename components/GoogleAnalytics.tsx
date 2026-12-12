import Script from "next/script";

/**
 * GA4 の計測タグ。
 * 計測ID（G-XXXXXXXXXX）は環境変数 NEXT_PUBLIC_GA_ID で渡す。
 * 本番環境（Vercel の Production）だけで読み込み、プレビューやローカルでは計測しない。
 */
export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const isProduction = process.env.VERCEL_ENV === "production";
  if (!gaId || !isProduction || !/^G-[A-Z0-9]+$/.test(gaId)) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
      </Script>
    </>
  );
}
