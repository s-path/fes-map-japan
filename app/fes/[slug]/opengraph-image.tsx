import { FESTS, formatDatesByYear, getFest } from "@/data/fests";
import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "フェスの日程と会場";
export const dynamicParams = false;

export function generateStaticParams() {
  return FESTS.map((f) => ({ slug: f.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFest(slug);
  if (!f) return new Response("Not found", { status: 404 });
  const dates = formatDatesByYear(f);
  return ogImage({
    kicker: `${f.region}・${f.pref}`,
    title: f.name,
    lines: [dates.length > 0 ? dates[0] : `例年${f.period}`, f.venue],
    badge: f.format,
  });
}
