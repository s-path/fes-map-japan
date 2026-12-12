# FES MAP JAPAN

全国のロックフェスを地図とカレンダーで探せるサイト（Next.js App Router）。

## 開発

```bash
npm install
npm run dev
```

## 構成

- `data/fests.ts` … 掲載フェスのデータ（日程・会場・公式URL）
- `data/mapLayout.ts` … 地図上のピン位置と、PCで並べる都道府県カードの位置
- `data/mapPaths.ts` … 日本列島イラストのパス
- `components/FesMap.tsx` … トップの地図
- スタイルは Tailwind CSS v4（テーマは `app/globals.css` の `@theme`）
- リント・整形は Biome（`npm run lint` / `npm run format`）
- `components/FesCalendar.tsx` … 開催カレンダー（PCは2か月表示）
- `app/fes/[slug]/page.tsx` … フェス詳細ページ（全フェス分を静的生成）
