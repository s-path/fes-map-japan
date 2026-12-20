// フェスの特徴を一言で（すべて掲載データから決める。データにないことは出さない）

import { ACCESS } from "@/data/access";
import { type Fest, toRuns } from "@/data/fests";

export function festFeatures(f: Fest): string[] {
  const out: string[] = [];
  const year = f.dates.toSorted().at(-1)?.slice(0, 4);
  const runs = year ? toRuns(f.dates.filter((d) => d.startsWith(year))) : [];
  const days = runs.reduce((n, r) => n + r.length, 0);
  const access = (ACCESS[f.slug] ?? []).join("");
  if (f.size === "大") out.push("大型フェス");
  if (f.format.includes("キャンプ")) out.push("キャンプ可");
  if (f.format.includes("屋内")) out.push(f.format === "屋内" ? "屋内で天気に左右されにくい" : "屋内ステージあり");
  if (f.format.includes("街なか")) out.push("街なかを回遊");
  if (f.note?.includes("オールナイト")) out.push("オールナイト");
  if (runs.length >= 2) out.push("複数の日程に分けて開催");
  else if (days >= 3) out.push(`${days}日間開催`);
  if (/徒歩(すぐ|約\d+分)?/.test(access) && !/徒歩約(2\d|[3-9]\d)分/.test(access)) out.push("駅から歩ける");
  if (access.includes("シャトルバス")) out.push("シャトルバスあり");
  return out;
}
