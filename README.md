# kuromoka.dev

kuromoka のプロフィールサイト。課外活動（技術同人誌・OSS）とランニング / ウォーキングを1ページにまとめている。

## デザイン

装飾を持たない素直な文書として組んでいる。配色はサイトアイコン（ドット絵アバター）から採った2色だけ。

| 役割 | 値 | 紙とのコントラスト |
| --- | --- | --- |
| 背景 | `#e6e3d8` | — |
| 文字（アイコンの髪色） | `#663300` | 8.0:1 |

- 見出しは Dela Gothic One、本文は Zen Kaku Gothic New、ラベル・リンク・技術名はモノスペース（M PLUS 1 Code）
- 全セクションが「左＝ラベル／右＝内容」の2カラムグリッド。40rem 未満では1カラムに畳む
- 名前は「くろもか/kuromoka」を一続きで組む。かな内での分割は禁じ、`/` の後ろにだけ改行機会（`<wbr>`）を置いている
- アイコンは `image-rendering: pixelated` で最近傍を保つ。素材は 192×192 で、表示は最大 80px
- 外部リンクのアイコンは本文冒頭の SVG スプライト（`.sprite`）。ブランドマークは [simple-icons](https://simpleicons.org/) の公式パスをインライン化したもの。**収録のない BOOTH はロゴを自作せず、汎用の外部リンク記号を当てている**

主題の性質上ダークモードは持たず、`color-scheme: light` を明示している。

## 構成

- pnpm / TypeScript / Vite
- Cloudflare Workers（Static Assets）で配信。ランタイムのスクリプトは持たない
- JS はスタイルの読み込みのみ（`src/main.ts`）

```
index.html        トップ
404.html          404 ページ
src/styles.css    スタイル一式
src/main.ts       エントリ
public/           アイコン / favicon / OG 画像
wrangler.jsonc    Cloudflare Workers 設定
```

## コマンド

```sh
pnpm install
pnpm dev        # 開発サーバ
pnpm build      # tsc --noEmit && vite build → dist/
pnpm preview    # ビルド成果物をローカルで確認
pnpm cf:dev     # Workers ランタイムで確認
pnpm deploy     # ビルドして Cloudflare へデプロイ
```

## アクセス解析

GA4（`G-FPFSWTY7ZP`）の gtag.js を `index.html` / `404.html` の `<head>` 先頭に直書きしている。計測 ID を変える場合は両ファイルを差し替える。

外部送信の告知は両ページのフッタ（`.site-footer`）に置いている。

## デプロイ

初回のみ `pnpm exec wrangler login` で認証する。以降は `pnpm deploy`。

独自ドメインは Cloudflare ダッシュボードの Workers & Pages → 対象の Worker → Settings → Domains & Routes から `kuromoka.dev` を割り当てる。

## favicon / OG 画像

favicon はドット絵のアバター。最近傍補間で整数倍・整数分の1にのみ拡縮し、SVG 版は `image-rendering: pixelated` で包んでどのサイズでも滲ませない。

| ファイル | 用途 |
| --- | --- |
| `favicon.svg` | 原寸を pixelated で包んだもの（主） |
| `favicon-32.png` / `favicon-96.png` | PNG フォールバック |
| `apple-touch-icon.png` | 192×192。iOS は透過を黒で合成するので背景色を敷いている |
| `avatar.png` | 本文中の名乗り用。192×192 |

`public/og.png`（1200×630）はサイト本体と同じ配色・書体・構成で作った静的ファイル。アイコンは外周の白だけを背景色に塗り替えて馴染ませている（服の白は残る）。内容を変える場合は差し替える。

## ライセンス

コード（`src/` / `*.html` / 設定ファイル）は [MIT](LICENSE)。

`public/` 以下の画像および本文中のプロフィール記述は対象外で、著作権を留保します。
