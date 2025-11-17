# タケヤ電機サイト 全体構成・ファイルマッピング

## サイト構成とデータファイル対応表

```
📁 タケヤ電機サイト
│
├─ 🏠 トップページ (/)
│  │  データ: homepage.json (新規作成)
│  │  デザイン: docs/designs/01_homepage.md
│  │
│  ├─ 📦 商品やサービス (/services)
│  │  │  データ: services_index.json (新規作成)
│  │  │  デザイン: docs/designs/02_services.md
│  │  │
│  │  ├─ これがタケヤデンキ (/services/about)
│  │  │  データ: about_takeyadenki.json ✅
│  │  │
│  │  ├─ タケヤデンキの挑戦 (/services/challenge)
│  │  │  データ: takeyadenki_challenge.json ✅
│  │  │
│  │  └─ 独自サービス (/services/unique)
│  │     データ: unique_services.json ✅
│  │
│  ├─ 🏪 店舗 (/stores)
│  │  │  データ: store_index.json ✅
│  │  │  デザイン: docs/designs/03_stores.md
│  │  │
│  │  ├─ 屋島店 (/stores/yashima)
│  │  │  データ: yashima_store.json ✅
│  │  │
│  │  ├─ 高松扇町店 (/stores/ougimachi)
│  │  │  データ: ougimachi_store.json ✅
│  │  │
│  │  ├─ さぬき志度店 (/stores/shido)
│  │  │  データ: shido_store.json ✅
│  │  │
│  │  ├─ さぬき三木店 (/stores/miki)
│  │  │  データ: miki_store.json ✅
│  │  │
│  │  └─ 技術サービス部 (/stores/tech-service)
│  │     データ: tech_service.json ✅
│  │
│  ├─ 🏢 会社案内 (/company)
│  │  │  データ: company_index.json (新規作成)
│  │  │  デザイン: docs/designs/04_company.md
│  │  │
│  │  ├─ 会社概要 (/company/outline)
│  │  │  データ: company_outline.json ✅
│  │  │
│  │  ├─ 企業理念 (/company/vision)
│  │  │  データ: company_vision.json ✅
│  │  │
│  │  └─ 経営戦略 (/company/strategy)
│  │     データ: company_strategy.json ✅
│  │
│  ├─ 👥 採用情報 (/recruit)
│  │  │  データ: recruit_message.json ✅
│  │  │  デザイン: docs/designs/05_recruit.md (メルカリ風)
│  │  │
│  │  ├─ 正社員募集 (/recruit/fulltime)
│  │  │  データ: recruit_fulltime.json ✅
│  │  │
│  │  └─ パート・アルバイト募集 (/recruit/parttime)
│  │     データ: recruit_parttime.json ✅
│  │
│  ├─ 📰 ニュース・イベント (/news)
│  │  │  データ: news_index.json (新規作成)
│  │  │  デザイン: docs/designs/06_news.md
│  │  │
│  │  └─ イベント・セール情報 (/news/events)
│  │     データ: events_sales.json ✅
│  │
│  └─ 📧 お問い合わせ (/contact)
│     │  データ: contact_inquiry.json ✅
│     │  デザイン: docs/designs/07_contact.md
│     │
│     ├─ 店舗物件募集 (/contact/property)
│     │  データ: property_recruitment.json ✅
│     │
│     └─ 協力業者募集 (/contact/partner)
│        データ: partner_recruitment.json ✅
```

## 新規作成が必要なJSONファイル

### 1. homepage.json
トップページ用の統合データ

### 2. services_index.json
商品・サービス一覧ページ

### 3. company_index.json
会社案内トップページ

### 4. news_index.json
ニュース一覧ページ

## ディレクトリ構造

```
takeya-d-site/
├─ src/
│  ├─ app/
│  │  ├─ page.tsx                           # トップページ
│  │  ├─ layout.tsx                         # ルートレイアウト
│  │  │
│  │  ├─ services/
│  │  │  ├─ page.tsx                        # サービス一覧
│  │  │  ├─ about/page.tsx
│  │  │  ├─ challenge/page.tsx
│  │  │  └─ unique/page.tsx
│  │  │
│  │  ├─ stores/
│  │  │  ├─ page.tsx                        # 店舗一覧
│  │  │  ├─ yashima/page.tsx
│  │  │  ├─ ougimachi/page.tsx
│  │  │  ├─ shido/page.tsx
│  │  │  ├─ miki/page.tsx
│  │  │  └─ tech-service/page.tsx
│  │  │
│  │  ├─ company/
│  │  │  ├─ page.tsx                        # 会社案内トップ
│  │  │  ├─ outline/page.tsx
│  │  │  ├─ vision/page.tsx
│  │  │  └─ strategy/page.tsx
│  │  │
│  │  ├─ recruit/
│  │  │  ├─ page.tsx                        # 採用メッセージ
│  │  │  ├─ fulltime/page.tsx
│  │  │  └─ parttime/page.tsx
│  │  │
│  │  ├─ news/
│  │  │  ├─ page.tsx                        # ニュース一覧
│  │  │  └─ events/page.tsx
│  │  │
│  │  └─ contact/
│  │     ├─ page.tsx                        # お問い合わせ
│  │     ├─ property/page.tsx
│  │     └─ partner/page.tsx
│  │
│  ├─ components/
│  │  ├─ common/
│  │  │  ├─ Header.tsx
│  │  │  ├─ Footer.tsx
│  │  │  ├─ Breadcrumbs.tsx
│  │  │  └─ PageHero.tsx                    # ヒーローセクション共通
│  │  │
│  │  ├─ animations/
│  │  │  ├─ FadeIn.tsx
│  │  │  ├─ SlideIn.tsx
│  │  │  └─ ScrollReveal.tsx
│  │  │
│  │  ├─ home/                               # トップページ用
│  │  │  ├─ HeroSection.tsx
│  │  │  ├─ ServicesSection.tsx
│  │  │  ├─ StoresSection.tsx
│  │  │  ├─ NewsSection.tsx
│  │  │  └─ CTASection.tsx
│  │  │
│  │  ├─ services/                           # サービスページ用
│  │  │  ├─ ServiceCard.tsx
│  │  │  └─ ServiceDetail.tsx
│  │  │
│  │  ├─ stores/                             # 店舗ページ用
│  │  │  ├─ StoreCard.tsx
│  │  │  ├─ StoreMap.tsx
│  │  │  └─ StaffProfile.tsx
│  │  │
│  │  ├─ company/                            # 会社案内用
│  │  │  ├─ Timeline.tsx
│  │  │  ├─ VisionCard.tsx
│  │  │  └─ StrategySection.tsx
│  │  │
│  │  ├─ recruit/                            # 採用ページ用（メルカリ風）
│  │  │  ├─ HeroSection.tsx
│  │  │  ├─ MessageSection.tsx
│  │  │  ├─ ValuesSection.tsx
│  │  │  ├─ InterviewSection.tsx
│  │  │  ├─ StatsSection.tsx
│  │  │  ├─ PositionsSection.tsx
│  │  │  ├─ FlowSection.tsx
│  │  │  └─ CTASection.tsx
│  │  │
│  │  ├─ news/                               # ニュースページ用
│  │  │  ├─ NewsCard.tsx
│  │  │  └─ EventCalendar.tsx
│  │  │
│  │  └─ contact/                            # お問い合わせ用
│  │     ├─ ContactForm.tsx
│  │     └─ ContactInfo.tsx
│  │
│  ├─ data/
│  │  ├─ homepage.json                       # 新規
│  │  ├─ services_index.json                # 新規
│  │  ├─ company_index.json                 # 新規
│  │  ├─ news_index.json                    # 新規
│  │  ├─ about_takeyadenki.json             # 既存
│  │  ├─ takeyadenki_challenge.json         # 既存
│  │  ├─ unique_services.json               # 既存
│  │  ├─ store_index.json                   # 既存
│  │  ├─ yashima_store.json                 # 既存
│  │  ├─ ougimachi_store.json               # 既存
│  │  ├─ shido_store.json                   # 既存
│  │  ├─ miki_store.json                    # 既存
│  │  ├─ tech_service.json                  # 既存
│  │  ├─ company_outline.json               # 既存
│  │  ├─ company_vision.json                # 既存
│  │  ├─ company_strategy.json              # 既存
│  │  ├─ recruit_message.json               # 既存
│  │  ├─ recruit_fulltime.json              # 既存
│  │  ├─ recruit_parttime.json              # 既存
│  │  ├─ events_sales.json                  # 既存
│  │  ├─ contact_inquiry.json               # 既存
│  │  ├─ property_recruitment.json          # 既存
│  │  └─ partner_recruitment.json           # 既存
│  │
│  ├─ styles/
│  │  ├─ theme.ts                            # MUIテーマ設定
│  │  └─ globalStyles.ts
│  │
│  ├─ types/
│  │  └─ index.ts                            # 型定義
│  │
│  └─ utils/
│     └─ dataLoader.ts                       # JSONデータ読み込み
│
├─ docs/
│  ├─ PROJECT_GUIDELINES.md                  # 全体ガイドライン
│  │
│  └─ designs/                                # ページ別デザイン指示書
│     ├─ 01_homepage.md
│     ├─ 02_services.md
│     ├─ 03_stores.md
│     ├─ 04_company.md
│     ├─ 05_recruit.md                       # メルカリ風
│     ├─ 06_news.md
│     └─ 07_contact.md
│
└─ public/
   └─ images/
      ├─ hero/
      ├─ services/
      ├─ stores/
      ├─ company/
      ├─ recruit/
      └─ news/
```

## デザインテーマ統一方針

### メルカリ風デザインを全ページに適用

#### 共通要素
1. **大胆なヒーローセクション**
   - 全画面または大きなビジュアル
   - キャッチコピー
   - スクロール誘導

2. **ストーリー性のある構成**
   - 導入 → 詳細 → 事例 → CTA

3. **カードデザイン**
   - 白背景、シャドウ
   - ホバーで浮き上がる

4. **スクロールアニメーション**
   - Framer Motionで順次表示
   - パララックス効果

5. **余白の使い方**
   - 大胆な余白
   - セクション間: 120px (PC) / 60px (SP)

6. **タイポグラフィ**
   - 大きな見出し
   - 読みやすい本文

#### ページ別の特徴

| ページ | デザインの特徴 |
|--------|--------------|
| トップ | フルスクリーンヒーロー、各セクションへのカード導線 |
| サービス | 3カラムカード、詳細ページへの遷移 |
| 店舗 | マップ連携、スタッフカルーセル |
| 会社案内 | タイムライン、数字の可視化 |
| 採用 | **メルカリ風（完全版）**、社員インタビュー |
| ニュース | カードグリッド、カテゴリーフィルター |
| お問い合わせ | シンプルフォーム、アクセス情報 |

## カラーパレット（全ページ共通）

```typescript
const theme = {
  primary: '#1E51A2',       // メインカラー（青）
  secondary: '#F3981E',     // サブカラー（オレンジ）
  accent: '#FF6B6B',        // CTAボタン用
  
  background: {
    white: '#FFFFFF',
    lightGray: '#F8F9FA',
    darkSection: '#1A1A1A',  // メルカリ風ダークセクション
  },
  
  text: {
    primary: '#2C3E50',
    secondary: '#7F8C8D',
    light: '#FFFFFF',
  },
  
  success: '#27AE60',
  warning: '#F39C12',
  error: '#E74C3C',
}
```

## 開発の進め方

### フェーズ1: 基盤構築（1週間）
1. プロジェクトセットアップ
2. 共通コンポーネント（Header, Footer）
3. MUIテーマ設定
4. アニメーションコンポーネント

### フェーズ2: 主要ページ（2週間）
5. トップページ
6. サービスページ
7. 採用ページ（メルカリ風）

### フェーズ3: 詳細ページ（2週間）
8. 店舗ページ
9. 会社案内ページ
10. ニュースページ

### フェーズ4: 仕上げ（1週間）
11. お問い合わせページ
12. 全体調整・最適化
13. テスト・デプロイ

## 次のステップ

1. ✅ 新規JSONファイルの作成
2. ✅ ページ別デザイン指示書の作成
3. 🔄 実装開始

どのページから作成を開始しますか？
