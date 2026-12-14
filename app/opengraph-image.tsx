import { FESTS } from "@/data/fests";
import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "FES MAP JAPAN 全国ロックフェスマップ";

export default async function Image() {
  return ogImage({
    kicker: "全国ロックフェスマップ 2026-2027",
    title: "全国のロックフェスを地図で探す",
    lines: [`全国${FESTS.length}フェスの日程・会場・アクセス・周辺の宿`],
  });
}
