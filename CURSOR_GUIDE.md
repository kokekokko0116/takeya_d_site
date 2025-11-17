# Cursor での開発手順ガイド

## 📋 事前準備

### 1. プロジェクトのセットアップ（完了済み）
```bash
cd ~/Desktop/takeya-d-site
```

### 2. ファイルの配置
```bash
# データファイルを配置
cp -r ~/Desktop/outputs/*.json src/data/

# ドキュメントを配置
mkdir -p docs/designs
cp ~/Desktop/outputs/README.md docs/
cp ~/Desktop/outputs/SITE_STRUCTURE.md docs/
cp ~/Desktop/outputs/nextjs_project_prompt.md docs/PROJECT_GUIDELINES.md
cp ~/Desktop/outputs/designs/*.md docs/designs/

# 確認
ls -la src/data/
ls -la docs/
```

---

## 🎯 Cursor での開発フロー

### ステップ1: プロジェクトをCursorで開く

```bash
# Cursorでプロジェクトを開く
cursor ~/Desktop/takeya-d-site
```

または、Cursorアプリから:
- File → Open Folder → `takeya-d-site`を選択

---

## 💡 Cursor の使い方（AI活用）

### 方法A: Composer を使う（推奨）

Cursorの **Composer** 機能で複数ファイルを一度に生成できます。

#### 1. Composerを開く
- `Cmd + I` (Mac) / `Ctrl + I` (Windows)
- または、サイドバーの「Composer」タブ

#### 2. 最初のプロンプト例

```
タケヤ電機株式会社のサイトを構築します。

【プロジェクト情報】
- Next.js 14 (App Router) + TypeScript
- Material-UI (MUI) + Framer Motion
- メルカリ風デザインをベース

【参照ファイル】
@docs/PROJECT_GUIDELINES.md を基本方針として参照
@docs/SITE_STRUCTURE.md でサイト構成を確認

【今回の作業】
以下のファイルを作成してください:

1. src/styles/theme.ts
   - MUIテーマ設定
   - カラー: Primary #1E51A2, Secondary #F3981E
   - docs/PROJECT_GUIDELINES.md の「デザイン仕様」セクションを参照

2. src/app/layout.tsx
   - ルートレイアウト
   - Header, Footerを含む
   - MUIプロバイダー設定

3. src/components/common/Header.tsx
   - グローバルナビゲーション
   - レスポンシブ対応

4. src/components/common/Footer.tsx
   - 企業情報、サイトマップ
   - コピーライト

まずこの4つから作成をお願いします。
```

#### 3. Composer の便利な機能
- **@ファイル名**: 特定ファイルを参照に追加
- **Accept All**: すべての変更を適用
- **Apply**: 選択した変更のみ適用

---

### 方法B: Chat を使う

サイドバーのChatで段階的に質問・指示

#### 例1: 最初の設定
```
@docs/PROJECT_GUIDELINES.md を読んで、
このプロジェクトの概要を理解してください。

理解できたら「理解しました」と返答してください。
```

#### 例2: コンポーネント作成
```
@docs/designs/01_homepage.md を参照して、
トップページのヒーローセクションを作成してください。

使用データ: @src/data/homepage.json
コンポーネント名: src/components/home/HeroSection.tsx
```

---

## 📝 段階的な開発プラン

### フェーズ1: 基盤構築（1日目）

#### Composerプロンプト
```
【フェーズ1: 基盤構築】

@docs/PROJECT_GUIDELINES.md の仕様に従って、
以下のファイルを作成してください:

1. src/styles/theme.ts
   - MUIテーマ（カラー、タイポグラフィ、ブレークポイント）

2. src/utils/dataLoader.ts
   - JSONファイル読み込み関数

3. src/types/index.ts
   - TypeScript型定義（Homepage, Services, Stores等）

4. src/app/layout.tsx
   - ルートレイアウト
   - ThemeProvider設定
   - フォント設定

5. src/components/common/Header.tsx
   - グローバルナビゲーション
   - レスポンシブメニュー

6. src/components/common/Footer.tsx
   - フッター情報
```

---

### フェーズ2: アニメーションコンポーネント（1日目）

#### Composerプロンプト
```
【フェーズ2: アニメーションコンポーネント】

Framer Motionを使って以下を作成:

1. src/components/animations/FadeIn.tsx
   - フェードインアニメーション
   - スクロールでトリガー

2. src/components/animations/SlideIn.tsx
   - スライドインアニメーション（上下左右対応）

3. src/components/animations/ScrollReveal.tsx
   - スクロール位置で順次表示

使用方法の例も含めてください。
```

---

### フェーズ3: トップページ（2日目）

#### Composerプロンプト
```
【フェーズ3: トップページ】

@docs/designs/01_homepage.md の設計に従って、
@src/data/homepage.json のデータを使用し、
トップページを作成してください。

必要なファイル:
1. src/app/page.tsx (メインページ)
2. src/components/home/HeroSection.tsx
3. src/components/home/IntroSection.tsx (カウントアップ含む)
4. src/components/home/ServicesSection.tsx
5. src/components/home/StoresSection.tsx
6. src/components/home/NewsSection.tsx
7. src/components/home/RecruitSection.tsx
8. src/components/home/CTASection.tsx

各セクションはアニメーションを含めてください。
```

---

### フェーズ4: 採用ページ（メルカリ風）（3-4日目）

#### Composerプロンプト
```
【フェーズ4: 採用ページ - メルカリ風完全版】

@docs/designs/05_recruit.md の設計に従って、
@src/data/recruit_message.json のデータを使用し、
採用ページを作成してください。

重要: メルカリ採用サイト風の大胆なデザインで。

必要なファイル:
1. src/app/recruit/page.tsx
2. src/components/recruit/HeroSection.tsx (全画面ヒーロー)
3. src/components/recruit/MessageSection.tsx (社長メッセージ)
4. src/components/recruit/ValuesSection.tsx (3つの魅力)
5. src/components/recruit/InterviewSection.tsx (社員インタビュースライダー)
6. src/components/recruit/StatsSection.tsx (数字のカウントアップ)
7. src/components/recruit/PositionsSection.tsx (募集職種)
8. src/components/recruit/FlowSection.tsx (応募フロー)
9. src/components/recruit/CTASection.tsx

特にインタビューセクションは大きな写真を使用してください。
```

---

### フェーズ5: 店舗ページ（5日目）

#### Composerプロンプト
```
【フェーズ5: 店舗ページ】

@docs/designs/03_stores.md の設計に従って作成:

1. 店舗一覧ページ
   - src/app/stores/page.tsx
   - @src/data/store_index.json を使用

2. 店舗詳細ページ（屋島店の例）
   - src/app/stores/yashima/page.tsx
   - @src/data/yashima_store.json を使用

必要なコンポーネント:
- src/components/stores/StoreCard.tsx
- src/components/stores/StoreHero.tsx
- src/components/stores/StoreInfo.tsx
- src/components/stores/StaffProfile.tsx

スタッフプロフィールは大きな写真でメルカリ風に。
```

---

## 🔧 Cursor の便利な機能

### 1. インラインエディット
- コード内で `Cmd + K` (Mac) / `Ctrl + K` (Windows)
- 選択した部分だけを修正依頼

**例:**
```typescript
// この部分を選択して Cmd + K
<Typography variant="h1">タイトル</Typography>

// プロンプト:
「アニメーションを追加してください」
```

### 2. コードレビュー
- コード選択 → 右クリック → "Cursor: Review"
- AIがコードをレビュー

### 3. ドキュメント参照
- `@ファイル名` で特定ファイルをコンテキストに追加
- `@folder/` でフォルダ全体を参照

### 4. ターミナル操作
- Cursor内のターミナルで直接実行
```bash
npm run dev
```

---

## 🎨 デザイン確認しながら開発

### 開発サーバー起動
```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開く

### リアルタイム確認
1. Cursorで編集
2. 保存（Auto Save推奨）
3. ブラウザが自動リロード
4. デザイン確認
5. 気になる箇所を修正

---

## 💡 効率的な開発のコツ

### 1. 1セクションずつ作成
```
❌ ダメな例:
「トップページ全部作って」

✅ 良い例:
「まずヒーローセクションだけ作成してください。
@docs/designs/01_homepage.md のヒーローセクション部分を参照。」
```

### 2. データファイルを明示
```
必ず @src/data/ファイル名.json を指定する

例:
「@src/data/homepage.json の hero セクションを使用して...」
```

### 3. デザイン指示書を活用
```
「@docs/designs/01_homepage.md のセクション3を参照して、
サービスカードを作成してください」
```

### 4. エラーが出たら
```
エラーメッセージをそのままChatに貼り付け:

「以下のエラーが出ました。修正してください:
[エラーメッセージ]」
```

---

## 📂 開発中のファイル構造確認

Cursorのエクスプローラーで確認:

```
src/
├─ app/
│  ├─ layout.tsx          ← フェーズ1で作成
│  ├─ page.tsx            ← フェーズ3で作成
│  ├─ recruit/
│  │  └─ page.tsx         ← フェーズ4で作成
│  └─ stores/
│     └─ page.tsx         ← フェーズ5で作成
├─ components/
│  ├─ common/             ← フェーズ1
│  ├─ animations/         ← フェーズ2
│  ├─ home/               ← フェーズ3
│  ├─ recruit/            ← フェーズ4
│  └─ stores/             ← フェーズ5
├─ data/                  ← 配置済み
├─ styles/                ← フェーズ1
└─ types/                 ← フェーズ1
```

---

## ⚠️ よくある問題と解決策

### 問題1: インポートエラー
```typescript
// エラー: Cannot find module '@/components/...'

// 解決: tsconfig.json を確認
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### 問題2: MUIスタイルが効かない
```typescript
// layout.tsx に ThemeProvider があるか確認
import { ThemeProvider } from '@mui/material/styles';
import theme from '@/styles/theme';

<ThemeProvider theme={theme}>
  {children}
</ThemeProvider>
```

### 問題3: アニメーションが動かない
```typescript
// Framer Motion の 'use client' を確認
'use client';  // ← これが必要

import { motion } from 'framer-motion';
```

---

## 🎯 実装チェックリスト

開発中に確認:

### 各コンポーネント作成後
- [ ] TypeScript型エラーなし
- [ ] レスポンシブ対応（モバイル・タブレット・PC）
- [ ] アニメーション動作確認
- [ ] データ読み込み成功
- [ ] デザイン指示書通りのビジュアル

### ページ完成後
- [ ] 全セクション表示確認
- [ ] ナビゲーション動作
- [ ] パフォーマンス（読み込み速度）
- [ ] アクセシビリティ（Tab操作）

---

## 🚀 最初のプロンプト（コピペ用）

Cursorを開いたら、Composerに以下を貼り付けてスタート:

```
タケヤ電機株式会社のサイトを構築します。

【プロジェクト概要】
- Next.js 14 (App Router) + TypeScript + MUI + Framer Motion
- メルカリ風デザインをベース
- JSONデータ駆動

【初期設定】
@docs/PROJECT_GUIDELINES.md を読んで、プロジェクトの方針を理解してください。
@docs/SITE_STRUCTURE.md でサイト構成を確認してください。

理解できたら「理解しました」と返答し、次のステップを提案してください。
```

---

## 📞 困ったときは

1. **Cursor Chat で質問**
   ```
   「@docs/PROJECT_GUIDELINES.md を参照して、
   MUIのテーマ設定の方法を教えてください」
   ```

2. **既存ファイルを参考に**
   ```
   「@src/components/home/HeroSection.tsx と同じパターンで、
   ServicesSection を作成してください」
   ```

3. **エラーをそのまま貼り付け**
   ```
   「このエラーを修正してください:
   [エラーメッセージ]」
   ```

---

## ✅ 開発完了の目安

各フェーズ終了時:
- ブラウザで表示確認
- TypeScriptエラー 0
- デザイン指示書と照合
- レスポンシブ動作確認

全フェーズ完了後:
- 全ページ動作確認
- パフォーマンステスト
- デプロイ準備

---

準備はOKです！
まずは Cursor で `takeya-d-site` を開いて、
Composer に最初のプロンプトを貼り付けてみてください！
