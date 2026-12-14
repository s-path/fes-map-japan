// Amazonアソシエイト（スキー場サイト SNOWLINE と同じ仕組み）。
// 環境変数 AMAZON_ASSOCIATE_TAG（例: yourname-22）が入っていないあいだは、商品リンクを出さない。

export function amazonTag() {
  const t = process.env.AMAZON_ASSOCIATE_TAG?.trim();
  return t && /^[A-Za-z0-9-]{1,64}$/.test(t) ? t : undefined;
}

export function amazonSearchUrl(keyword: string, tag: string) {
  const u = new URL("https://www.amazon.co.jp/s");
  u.searchParams.set("k", keyword);
  u.searchParams.set("tag", tag);
  return u.toString();
}
