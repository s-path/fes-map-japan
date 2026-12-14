/** 日本時間の今日（YYYY-MM-DD）。サーバーでもブラウザでも使える */
export function todayJst(): string {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
}
