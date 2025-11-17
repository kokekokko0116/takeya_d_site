# タケヤ電機サイト 構築用ファイル一覧

## 📁 作成済みファイル

### 設計書・ガイドライン
- ✅ `SITE_STRUCTURE.md` - サイト全体構成とファイルマッピング
- ✅ `PROJECT_GUIDELINES.md` - Next.js + MUI 開発ガイドライン (nextjs_project_prompt.md)

### JSONデータファイル

#### 新規作成
- ✅ `homepage.json` - トップページ
- ✅ `services_index.json` - サービス一覧

#### 既存ファイル（そのまま使用）
- ✅ `about_takeyadenki.json` - これがタケヤデンキ
- ✅ `takeyadenki_challenge.json` - タケヤデンキの挑戦
- ✅ `unique_services.json` - 独自サービス
- ✅ `store_index.json` - 店舗一覧
- ✅ `yashima_store.json` - 屋島店
- ✅ `ougimachi_store.json` - 高松扇町店
- ✅ `shido_store.json` - さぬき志度店
- ✅ `miki_store.json` - さぬき三木店
- ✅ `tech_service.json` - 技術サービス部
- ✅ `company_outline.json` - 会社概要
- ✅ `company_vision.json` - 企業理念
- ✅ `company_strategy.json` - 経営戦略
- ✅ `recruit_message.json` - 採用メッセージ
- ✅ `recruit_fulltime.json` - 正社員募集
- ✅ `recruit_parttime.json` - パート・アルバイト募集
- ✅ `events_sales.json` - イベント・セール
- ✅ `contact_inquiry.json` - お問い合わせ
- ✅ `property_recruitment.json` - 店舗物件募集
- ✅ `partner_recruitment.json` - 協力業者募集

### デザイン指示書
- ✅ `designs/01_homepage.md` - トップページ詳細設計
- ✅ `designs/03_stores.md` - 店舗ページ詳細設計
- ✅ `designs/05_recruit.md` - 採用ページ詳細設計（メルカリ風完全版）

---

## 🚀 次のステップ

### 1. Next.jsプロジェクトへのファイル配置

```bash
# プロジェクトディレクトリに移動
cd takeya-d-site

# JSONファイルをdata/に配置
cp /path/to/outputs/*.json src/data/

# ガイドラインをdocs/に配置
mkdir -p docs/designs
cp /path/to/outputs/SITE_STRUCTURE.md docs/
cp /path/to/outputs/PROJECT_GUIDELINES.md docs/ 
cp /path/to/outputs/designs/*.md docs/designs/
```

### 2. 開発開始

優先順位に従って実装:

#### フェーズ1: 基盤（1週間）
```
1. MUIテーマ設定 (src/styles/theme.ts)
2. グローバルレイアウト (src/app/layout.tsx)
3. Header/Footerコンポーネント
4. アニメーションコンポーネント
```

#### フェーズ2: 主要ページ（2週間）
```
5. トップページ (/app/page.tsx)
   - designs/01_homepage.md を参照
   - homepage.json を使用

6. 採用ページ (/app/recruit/page.tsx)
   - designs/05_recruit.md を参照
   - recruit_message.json を使用
   - メルカリ風デザイン完全実装
```

#### フェーズ3: その他ページ（2週間）
```
7. サービスページ
8. 店舗ページ (designs/03_stores.md)
9. 会社案内ページ
10. ニュースページ
11. お問い合わせページ
```

---

## 📋 実装チェックリスト

### 共通コンポーネント
- [ ] Header (グローバルナビ)
- [ ] Footer
- [ ] Breadcrumbs
- [ ] PageHero (ヒーローセクション共通)
- [ ] FadeIn アニメーション
- [ ] SlideIn アニメーション
- [ ] ScrollReveal アニメーション

### トップページ
- [ ] HeroSection
- [ ] IntroSection (カウントアップ)
- [ ] ServicesSection (3カード)
- [ ] StoresSection (4カード)
- [ ] NewsSection
- [ ] RecruitSection
- [ ] CTASection

### 採用ページ（メルカリ風）
- [ ] HeroSection (全画面)
- [ ] MessageSection (社長メッセージ)
- [ ] ValuesSection (3つの魅力)
- [ ] InterviewSection (社員スライダー)
- [ ] StatsSection (数字カウントアップ)
- [ ] PositionsSection (募集職種)
- [ ] FlowSection (応募フロー)
- [ ] CTASection

### 店舗ページ
- [ ] StoreCard (一覧用)
- [ ] StoreHero (詳細ページヒーロー)
- [ ] StoreInfo (基本情報)
- [ ] StoreMap (Google Maps)
- [ ] StaffProfile (スタッフカード)

---

## 🎨 デザインテーマ

### カラーパレット
```typescript
primary: '#1E51A2'      // メインカラー（青）
secondary: '#F3981E'    // サブカラー（オレンジ）
accent: '#FF6B6B'       // CTAボタン用
```

### デザインスタイル
- **全ページ共通**: メルカリ風の大胆なビジュアルとアニメーション
- **トップ**: フルスクリーンヒーロー、カード導線
- **採用**: メルカリスタイル完全版、社員インタビュー重視
- **店舗**: 親しみやすさ、スタッフの顔が見える
- **会社案内**: 信頼感、タイムライン形式

---

## 📖 参考資料

### デザイン参考
- メルカリ採用サイト: https://careers.mercari.com/
- エディオン: https://www.edion.co.jp/
- サイボウズ: https://cybozu.co.jp/

### 技術ドキュメント
- Next.js 14: https://nextjs.org/docs
- MUI: https://mui.com/
- Framer Motion: https://www.framer.com/motion/

---

## 💡 実装時のポイント

### データ読み込み
```typescript
// utils/dataLoader.ts
export async function getPageData(filename: string) {
  const filePath = path.join(process.cwd(), 'src/data', filename);
  const fileContent = await fs.readFile(filePath, 'utf8');
  return JSON.parse(fileContent);
}

// ページでの使用
const data = await getPageData('homepage.json');
```

### アニメーション
```typescript
// 基本的なフェードイン
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
  {content}
</motion.div>
```

### レスポンシブ
```typescript
// MUIのBreakpoint活用
<Box
  sx={{
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' },
    gap: { xs: 2, md: 4 },
  }}
>
```

---

## 🔧 追加で必要な作業

### JSONファイル作成
まだ作成していないインデックスページ用のJSON:

1. `company_index.json` - 会社案内トップページ
2. `news_index.json` - ニュース一覧ページ

これらは必要に応じて作成してください。

### デザイン指示書作成
まだ作成していないページ:

1. `designs/02_services.md` - サービス詳細ページ
2. `designs/04_company.md` - 会社案内ページ
3. `designs/06_news.md` - ニュースページ
4. `designs/07_contact.md` - お問い合わせページ

必要に応じて追加作成します。

---

## ❓ よくある質問

### Q1: どのページから実装すべき？
A: トップページ → 採用ページ → 店舗ページ の順がおすすめです。

### Q2: 全ページでメルカリ風デザインにする？
A: はい。大胆なヒーローとカードデザインを全ページに適用しますが、採用ページが最も完全版です。

### Q3: JSONデータの更新方法は？
A: `src/data/`内のJSONファイルを直接編集し、Gitでバージョン管理します。

### Q4: 画像はどこに配置？
A: `public/images/`配下に、ページごとのフォルダを作成して配置します。

---

## 📞 サポート

実装中に不明点があれば、以下を確認:
1. `docs/PROJECT_GUIDELINES.md` - 全体ガイドライン
2. `docs/designs/*.md` - ページ別デザイン指示書
3. `docs/SITE_STRUCTURE.md` - ファイル構成

それでも解決しない場合は、具体的なページとセクションを指定して質問してください。
