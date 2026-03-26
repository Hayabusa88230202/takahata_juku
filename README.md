# 東大式進学塾 高畠まなび舎（Webサイト）

高畠町の学習塾「東大式進学塾 高畠まなび舎」の公式サイトです。  
現在は **公開前レビューしやすい状態** を目標に、本文・SEO・構造化データの土台を整備しています。

## セットアップ

```bash
npm install
```

## 開発サーバー起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開きます。

## ローカル確認方法（非エンジニア向け）

1. 開発サーバーを起動（`npm run dev`）
2. 下記URLを順番に開いて表示を確認
   - トップ: `http://localhost:3000/`
   - コース・料金: `http://localhost:3000/courses`
   - 時間割: `http://localhost:3000/schedule`
   - 講習案内: `http://localhost:3000/seasonal`
   - 理念・塾長紹介: `http://localhost:3000/about`
   - 教室紹介: `http://localhost:3000/classroom`
   - FAQ: `http://localhost:3000/faq`
   - お問い合わせ: `http://localhost:3000/contact`
3. 文字やリンク導線、スマホ表示（ブラウザのモバイル表示）を確認


## レビュー用スクリーンショットの取得方法

1. 開発サーバーを起動

```bash
npm run dev
```

2. 別ターミナルでスクリーンショットを取得

```bash
npm run capture:screenshots
```

3. 画像保存先
- デスクトップ幅: `review-screenshots/desktop/`
- スマホ幅: `review-screenshots/mobile/`

※ 取得スクリプト: `scripts/capture-screenshots.mjs`

## ビルド / 静的チェック

```bash
npm run lint
npm run build
```

## ダミー値の場所（差し替え前提）

- LINE / フォーム / Google Map URL、住所  
  `src/lib/site.ts`
- OGPのプレースホルダ画像パス  
  `src/lib/site.ts`（`defaultOgImage`）
- OGPプレースホルダ実体  
  `public/og/default-og.svg`
- トップページ本文・見出し・SEO文言  
  `src/content/home.ts`
- 下層ページ本文（理念/講習/教室/問い合わせ）  
  `src/content/about.ts`, `src/content/seasonal.ts`, `src/content/classroom.ts`, `src/content/contact.ts`
- コース概要・CTA文言  
  `src/content/courses.ts`
- 時間割概要  
  `src/content/schedule.ts`
- FAQ本文  
  `src/content/faq.ts`
- 統計グラフのデータ・出典・注記  
  `src/content/stats.ts`

## 画像がなくても確認できること

- 全ページの導線、本文、見出し階層
- CTA（LINE / フォーム / Googleマップ）遷移
- FAQアコーディオンの開閉
- グラフ表示、凡例、注記、出典表示
- SEO metadata / 構造化データ（FAQ / Breadcrumb）の出力土台

## 本番前に見るべき確認ポイント

1. `SITE_URL` と外部URLを本番値に差し替え
2. OGP画像を本番画像へ差し替え
3. FAQ / Breadcrumb / Organization schema の内容確認
4. スマホ表示でCTAのタップ領域と可読性確認
5. 各ページのtitle/description/OGP文言の最終チェック

## コンポーネント構成

- トップページUI: `src/components/sections/HomeSkeleton.tsx`
- 再利用UI: `src/components/ui/*`
- 統計グラフ: `src/components/charts/StatChartCard.tsx`, `src/components/charts/StatsSection.tsx`
- SEOユーティリティ: `src/lib/seo.ts`, `src/components/seo/JsonLd.tsx`, `src/components/seo/BreadcrumbNav.tsx`

## 次フェーズ候補

1. 実画像（教室・講師）差し替えと画像最適化
2. OGP画像の本番デザイン反映
3. FAQ schema / Breadcrumb schema の最終文言調整