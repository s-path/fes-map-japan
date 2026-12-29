// チケットの一覧に渡すフェスの情報（トップと /tickets で共通）

import type { TicketFest } from "@/components/TicketBox";
import { FESTS, formatShortDates } from "@/data/fests";
import { currentTickets } from "@/data/tickets";

export function ticketFests(today: string): TicketFest[] {
  return FESTS.flatMap((f) => {
    const t = currentTickets(f.slug, f.dates, today);
    if (!t) return [];
    const dates = f.dates.filter((d) => d.startsWith(t.year));
    return [{ slug: f.slug, name: f.name, pref: f.pref, dates, when: formatShortDates(dates) }];
  });
}
