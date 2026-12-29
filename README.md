# FES MAP JAPAN

全国のロックフェスを地図とカレンダーで探せるサイト（Next.js App Router）。

## 開発

```bash
npm install
npm run dev
```

## 構成

- `data/fests.ts` … 掲載フェスのデータ（日程・会場・公式URL）
- `data/tickets.ts` … チケットの料金と受付期間（公式サイトで確認できたものだけ。締め切りを過ぎると自動で「受付終了」になる）
- `data/mapLayout.ts` … 地図上のピン位置と、PCで並べる都道府県カードの位置
- `data/mapPaths.ts` … 日本列島イラストのパス
- `components/FesMap.tsx` … トップの地図
- スタイルは Tailwind CSS v4（テーマは `app/globals.css` の `@theme`）
- リント・整形は Biome（`npm run lint` / `npm run format`）
- `components/FesCalendar.tsx` … 開催カレンダー（PCは2か月表示）
- `app/fes/[slug]/page.tsx` … フェス詳細ページ（全フェス分を静的生成）

## OGP画像のフォント

OGP画像（`lib/og.tsx`）は、サイトで使う文字だけに絞った Noto Sans CJK JP Black（`assets/og/`、SIL OFL 1.1）を使います。
フェスを追加して新しい漢字が増えたら、`python3 scripts/build-og-font.py` でフォントを作り直してください（要 `pip install fonttools`）。

## 記事の書き方

記事は `content/` の下に、1記事＝1ファイル（`.mdx`）で置きます。置いた場所でURLと種類が決まり、一覧・関連記事・サイトマップには自動で載ります。

| 置き場所                          | URL                    | 種類                                         |
| --------------------------------- | ---------------------- | -------------------------------------------- |
| `content/guide/<名前>.mdx`        | `/guide/<名前>`        | 準備ガイド（持ち物・服装など、フェス全般）   |
| `content/fes/<フェス>/<名前>.mdx` | `/fes/<フェス>/<名前>` | フェス別ガイド（詳細ページの下にぶら下がる） |
| `content/news/<名前>.mdx`         | `/news/<名前>`         | 速報（出演者・日程の発表など）               |
| `content/feature/<名前>.mdx`      | `/feature/<名前>`      | 特集・まとめ                                 |

- ファイル名は半角の小文字・数字・ハイフン。`<フェス>` は `data/fests.ts` の `slug`。
- 年ごとに更新する記事（「◯◯の持ち物」など）はURLに年を入れず、同じファイルを書き直して `updatedAt` を変える。

ファイルの先頭に、次の項目を書きます。

```mdx
---
title: "フジロックの服装と雨対策｜山の天気に備える持ち物"
description: "検索結果や一覧に出る説明文（120字くらい）"
fests: [fuji-rock]        # 関係するフェス。詳細ページからリンクされる（フェス別ガイドは置き場所のフェスが自動で入る）
formats: [野外]           # 準備ガイドだけ。この文字を形式に含むフェスの詳細ページに出る
weight: 10                # 省略可。大きいほど関連記事の上に出る
publishedAt: 2026-12-14
updatedAt: 2026-12-20     # 省略可
draft: true               # 省略可。true のあいだは公開されない
---

最初の段落（導入文）。

## 見出し

本文。[サイト内リンク](/fes/fuji-rock) や [外部リンク](https://example.com) が書けます。

<Items>

<Item name="モバイルバッテリー" must keyword="モバイルバッテリー 軽量" tips="コツ1｜コツ2">

持ち物カードの説明文。`must` を付けると「必ず用意」、付けないと「あると快適」。
`keyword` は Amazon で探す言葉（省略するとリンクを出さない）。
持ち物ではないもの（行き方・泊まり方の比較など）は `label="宿が多い"` のようにラベルの文字を決められる。

</Item>

</Items>
```

本文に書くことは、公式サイトなどで確認できた内容だけにします。料金やルールのように年で変わるものは、断定せず「公式サイトで確認」と書きます。
