import type { Metadata } from "next";
import { ListPage } from "@/components/FestList";
import { OpenTickets } from "@/components/TicketBox";
import { getFest } from "@/data/fests";
import { todayJst } from "@/lib/date";
import { ticketFests } from "@/lib/tickets";

const title = "ロックフェスのチケット先行・締め切り一覧【2027年】";
const description =
  "2027年に開かれるロックフェスの、いま受付中のチケット先行を締め切りが近い順にまとめています。先着か抽選か、受付期間、料金は、各フェスの公式サイトで確認したものです。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tickets" },
  openGraph: { url: "/tickets", title, description },
};
// 締め切りを過ぎた受付を、1日1回作り直して外す
export const revalidate = 86400;

export default function TicketsPage() {
  const today = todayJst();
  const fests = ticketFests(today);
  return (
    <ListPage
      path="/tickets"
      crumbs={[{ name: "チケット" }]}
      kicker="受付中のチケット"
      title={title}
      lead={description}
      fests={fests.map((f) => getFest(f.slug)).filter((f) => f !== undefined)}
    >
      <OpenTickets fests={fests} today={today} />
      <p className="text-body m-0 text-[13px] leading-relaxed">
        公式サイトで受付を確認できたフェスだけを載せています。売り切れや変更もあるため、申し込む前に公式サイトをご確認ください。
      </p>
    </ListPage>
  );
}
