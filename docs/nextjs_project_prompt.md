# タケヤ電機株式会社 企業サイト構築プロンプト

## プロジェクト概要
Next.js（App Router）とMaterial-UI（MUI）を使用して、タケヤ電機株式会社の企業サイトを構築します。
一度にすべてを作るのではなく、**ページごとに段階的に開発**を進めていきます。

## 技術スタック
- **フレームワーク**: Next.js 14+ (App Router)
- **UIライブラリ**: Material-UI (MUI) v5+
- **言語**: TypeScript
- **スタイリング**: MUI + Emotion (CSS-in-JS)
- **アニメーション**: Framer Motion（基本的なアニメーション実装用）
- **データ管理**: JSONファイルからの静的データ読み込み

## デザイン仕様

### カラーパレット
```typescript
const theme = {
  primary: '#1E51A2',      // メインカラー（青）
  secondary: '#F3981E',    // サブカラー（オレンジ）
  background: '#FFFFFF',   // 背景色
  text: {
    primary: '#333333',    // メインテキスト
    secondary: '#666666',  // サブテキスト
  },
  gray: {
    light: '#F5F5F5',
    medium: '#E0E0E0',
    dark: '#BDBDBD',
  }
}
```

### タイポグラフィ
- **見出し**: 游ゴシック体、Noto Sans JP
- **本文**: 游ゴシック体、Noto Sans JP
- **サイズ**: MUIのデフォルトタイポグラフィを基準に調整

### レスポンシブブレークポイント
- **モバイル**: 〜600px
- **タブレット**: 600px〜960px
- **デスクトップ**: 960px〜

## サイト構成

```
/
├─ トップページ (/)
├─ 商品やサービス (/services)
│  ├─ これがタケヤデンキ (/services/about)
│  ├─ タケヤデンキの挑戦 (/services/challenge)
│  └─ 独自サービス (/services/unique)
├─ 店舗情報 (/stores)
│  ├─ 店舗一覧 (/stores)
│  ├─ 屋島店 (/stores/yashima)
│  ├─ 高松扇町店 (/stores/ougimachi)
│  ├─ さぬき志度店 (/stores/shido)
│  ├─ さぬき三木店 (/stores/miki)
│  └─ 技術サービス部 (/stores/tech-service)
├─ 会社案内 (/company)
│  ├─ 会社概要 (/company/outline)
│  ├─ 企業理念 (/company/vision)
│  └─ 経営戦略 (/company/strategy)
├─ 採用情報 (/recruit)
│  ├─ 採用メッセージ (/recruit)
│  ├─ 正社員募集 (/recruit/fulltime)
│  └─ パート・アルバイト募集 (/recruit/parttime)
├─ ニュース・イベント (/news)
│  └─ イベント・セール情報 (/news/events)
├─ お問い合わせ (/contact)
└─ その他
   ├─ 店舗物件募集 (/other/property)
   └─ 協力業者募集 (/other/partner)
```

## ディレクトリ構造

```
src/
├─ app/
│  ├─ layout.tsx                 # ルートレイアウト
│  ├─ page.tsx                   # トップページ
│  ├─ services/
│  │  ├─ about/page.tsx
│  │  ├─ challenge/page.tsx
│  │  └─ unique/page.tsx
│  ├─ stores/
│  │  ├─ page.tsx
│  │  ├─ yashima/page.tsx
│  │  ├─ ougimachi/page.tsx
│  │  ├─ shido/page.tsx
│  │  ├─ miki/page.tsx
│  │  └─ tech-service/page.tsx
│  ├─ company/
│  │  ├─ outline/page.tsx
│  │  ├─ vision/page.tsx
│  │  └─ strategy/page.tsx
│  ├─ recruit/
│  │  ├─ page.tsx
│  │  ├─ fulltime/page.tsx
│  │  └─ parttime/page.tsx
│  ├─ news/
│  │  └─ events/page.tsx
│  ├─ contact/page.tsx
│  └─ other/
│     ├─ property/page.tsx
│     └─ partner/page.tsx
├─ components/
│  ├─ common/
│  │  ├─ Header.tsx              # ヘッダー（グローバルナビ）
│  │  ├─ Footer.tsx              # フッター
│  │  ├─ Breadcrumbs.tsx         # パンくずリスト
│  │  ├─ PageTitle.tsx           # ページタイトルセクション
│  │  └─ LoadingSpinner.tsx      # ローディング表示
│  ├─ animations/
│  │  ├─ FadeIn.tsx              # フェードインアニメーション
│  │  ├─ SlideIn.tsx             # スライドインアニメーション
│  │  └─ ScrollReveal.tsx        # スクロール時の表示アニメーション
│  └─ sections/
│     └─ (各ページ固有のセクションコンポーネント)
├─ data/
│  └─ (JSONファイルを配置)
├─ styles/
│  ├─ theme.ts                   # MUIテーマ設定
│  └─ globalStyles.ts            # グローバルスタイル
├─ types/
│  └─ index.ts                   # TypeScript型定義
└─ utils/
   └─ dataLoader.ts              # JSONデータ読み込み関数
```

## 共通コンポーネント仕様

### Header（ヘッダー）
- ロゴ（左上）
- グローバルナビゲーション
- ハンバーガーメニュー（モバイル）
- スクロール時に背景色変更のアニメーション
- 電話番号表示（PC版）

### Footer（フッター）
- 企業情報
- サイトマップ
- SNSリンク
- コピーライト

### Breadcrumbs（パンくずリスト）
- 現在位置の表示
- ホームへのリンク

### PageTitle（ページタイトル）
- 大きな見出し
- 背景画像またはグラデーション
- フェードインアニメーション

## アニメーション仕様

### 基本アニメーション
1. **フェードイン**: ページ読み込み時、要素の透明度を0→1に
2. **スライドイン**: 要素が下または左右から滑り込む
3. **スクロールトリガー**: スクロール位置に応じて要素を表示
4. **ホバーエフェクト**: ボタンやカードにマウスオーバー時の変化

### 実装例
```typescript
// Framer Motionを使用した基本的なフェードイン
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  {content}
</motion.div>
```

## データ読み込み仕様

### JSONファイルからのデータ取得
```typescript
// utils/dataLoader.ts
export async function getPageData(filename: string) {
  const filePath = path.join(process.cwd(), 'src/data', filename);
  const fileContent = await fs.readFile(filePath, 'utf8');
  return JSON.parse(fileContent);
}
```

### ページでの使用例
```typescript
// app/services/about/page.tsx
export default async function AboutPage() {
  const data = await getPageData('about_takeyadenki.json');
  return <AboutContent data={data} />;
}
```

## ページ開発の進め方

### 推奨開発順序
1. **共通コンポーネント**（Header, Footer, アニメーション）
2. **トップページ**（サイトの顔となるページ）
3. **会社案内系**（outline, vision, strategy）
4. **サービス紹介系**（about, challenge, unique）
5. **店舗情報系**（stores一覧と各店舗）
6. **採用情報系**（recruit）
7. **その他**（contact, news, property, partner）

### 各ページ開発時のチェックリスト
- [ ] レスポンシブ対応（モバイル・タブレット・デスクトップ）
- [ ] アニメーション実装
- [ ] アクセシビリティ対応（aria属性、セマンティックHTML）
- [ ] SEO対策（meta情報、構造化データ）
- [ ] パフォーマンス最適化（画像最適化、コード分割）
- [ ] JSONデータとの連携確認

## UI/UXガイドライン

### ボタンデザイン
- **Primary**: メインカラー背景、白文字
- **Secondary**: サブカラー背景、白文字
- **Outlined**: ボーダーのみ、ホバー時に背景色
- ホバー時: 透明度変更 + スケール1.05

### カードデザイン
- 白背景
- 軽いシャドウ（elevation: 2）
- ホバー時にシャドウ強化（elevation: 8）
- 角丸: 8px

### スペーシング
- セクション間: 80px (PC) / 40px (SP)
- 要素間: 24px (PC) / 16px (SP)
- コンテナ内余白: 40px (PC) / 20px (SP)

## アクセシビリティ

- セマンティックHTML使用（header, nav, main, footer, article, section）
- 適切なaria属性の設定
- キーボード操作対応
- 色覚異常への配慮（コントラスト比4.5:1以上）
- alt属性の設定

## SEO対策

### 各ページに必要なmeta情報
```typescript
export const metadata = {
  title: 'ページタイトル | タケヤ電機株式会社',
  description: 'ページの説明文（120文字程度）',
  openGraph: {
    title: 'ページタイトル',
    description: 'ページの説明文',
    images: ['/og-image.jpg'],
  },
};
```

## パフォーマンス最適化

- Next.js Image最適化の活用
- Dynamic Importでコード分割
- フォント最適化（next/font）
- 静的生成の活用

---

## ページ作成依頼時のテンプレート

ページ作成を依頼する際は、以下の形式で指示してください：

```
【ページ作成依頼】
ページ名: (例: これがタケヤデンキ)
URL: (例: /services/about)
使用JSONファイル: (例: about_takeyadenki.json)

【特記事項】
- 特別な要望や注意点があれば記載
```

このプロンプトに従って、一つずつページを作成していきましょう。
