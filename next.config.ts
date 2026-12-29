import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 記事（content/ の .mdx）を、あとから作り直されるページ（詳細ページなど）でも読めるようにする
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  async redirects() {
    return [
      // フェス別ガイドは詳細ページの下に移した
      { source: "/guide/fuji-rock-rain-clothes", destination: "/fes/fuji-rock/rain-clothes", permanent: true },
      // 共演の表記を出演者ごとのページにまとめた
      { source: "/artist/10-feet-x-g-freak-factory", destination: "/artist/10-feet", permanent: true },
      { source: "/artist/acidman-30th-anniversary", destination: "/artist/acidman", permanent: true },
    ];
  },
};

export default nextConfig;
