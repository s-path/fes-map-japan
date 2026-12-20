import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 記事（content/ の .mdx）を、あとから作り直されるページ（詳細ページなど）でも読めるようにする
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  async redirects() {
    return [
      // フェス別ガイドは詳細ページの下に移した
      { source: "/guide/fuji-rock-rain-clothes", destination: "/fes/fuji-rock/rain-clothes", permanent: true },
    ];
  },
};

export default nextConfig;
