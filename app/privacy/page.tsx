import type { Metadata } from "next";
import { Footer, Header } from "@/components/Header";
import { affiliatePrograms } from "@/lib/affiliate";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: `${SITE_NAME}のプライバシーポリシー（アクセス解析・アフィリエイト広告について）`,
  alternates: { canonical: "/privacy" },
};

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="shadow-soft rounded-[22px] bg-white px-[26px] py-6">
      <h2 className="text-ink m-0 mb-3 text-lg font-black">{heading}</h2>
      <div className="flex flex-col gap-3 text-[15px] leading-[1.8] [&_p]:m-0">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  const programs = affiliatePrograms();
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-[880px] flex-col gap-5 px-4 pt-10 sm:px-10">
        <h1 className="text-ink m-0 text-2xl font-black sm:text-3xl">プライバシーポリシー</h1>
        <Section heading="アクセス解析">
          <p>
            当サイトは、サイトの改善のために Google アナリティクス（GA4）を使っています。GA4 は Cookie
            を使って、閲覧したページや滞在時間などを個人を特定しない形で集めます。集めた情報は Google
            のプライバシーポリシーに沿って管理されます。
          </p>
          <p>
            Cookie はブラウザの設定で無効にできます。Google アナリティクスの収集を止めたいときは、Google
            が配布しているオプトアウト用のアドオンを使えます。
          </p>
        </Section>
        {programs.length > 0 && (
          <Section heading="アフィリエイト広告">
            <p>
              当サイトはアフィリエイト広告（{programs.join("・")}
              ）を利用しています。広告のリンクから宿の予約や商品の購入をすると、広告を出している会社が Cookie
              などで予約や購入を確認し、当サイトに報酬が支払われることがあります。
            </p>
          </Section>
        )}
        <Section heading="外部サイトへのリンク">
          <p>
            「公式サイトで確認」「会場の地図を見る」などのボタンは、各フェスの公式サイトや Google
            マップを新しいタブで開くだけのリンクです。フェスの詳細ページには Google
            マップの地図を埋め込んでおり、地図の表示には Google の Cookie
            が使われることがあります。リンク先での情報の扱いは、それぞれのサイトのポリシーに沿います。
          </p>
        </Section>
        <Section heading="お気に入りと現在地">
          <p>
            「お気に入り」に保存したフェスは、お使いの端末のブラウザの中にだけ保存され、当サイトのサーバーには送られません。「現在地から近い順」で使う位置情報も、並び替えのために端末の中で使うだけで、保存も送信もしません。
          </p>
        </Section>
        <Section heading="このページの変更">
          <p>使うサービスが変わったときは、このページを更新します。最新の内容はこのページでご確認ください。</p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
