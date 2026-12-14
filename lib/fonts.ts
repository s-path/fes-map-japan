/**
 * 英字だけの文字列には Kavoon（font-display）、日本語が混じるものは従来の font-en（Inter＋Noto）を使う。
 * Kavoon は日本語の字形を持たないので、「SUMMER SONIC 東京」のような混在は font-en のままにする
 */
export function isLatinOnly(text: string): boolean {
  return /^[\x20-\x7E]+$/.test(text);
}

export function enFont(text: string): "font-display" | "font-en" {
  return isLatinOnly(text) ? "font-display" : "font-en";
}
