/**
 * サイトのマーク（青い角丸に、稲妻の入った地図ピン）。
 * ファビコン（app/icon.svg）と public/logo.svg も同じ形
 */
export function LogoMark({ size = 34, tile = true }: { size?: number; tile?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      {tile && <rect width="64" height="64" rx="15" fill="#0A74DA" />}
      <path d="M32 58C32 58 13.5 41 13.5 26.5a18.5 18.5 0 0 1 37 0C50.5 41 32 58 32 58Z" fill="#FFE94D" />
      <path d="M35.5 11.5 22.5 30h8.5l-3.5 14 14-19.5h-8.5l2.5-13Z" fill="#E0226C" />
    </svg>
  );
}
