# サービスページ デザイン指示書
## URL: /services (一覧), /services/{service-id} (詳細)

---

## デザインコンセプト
**メルカリ風の大胆なビジュアルでサービスの価値を伝える**

- ストーリー性のある構成
- 大きな写真とキャッチコピー
- スクロールで段階的に理解を深める

---

## サービス一覧ページ (/services)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーローセクション                   │
│  - 「お客様の暮らしを支える」       │
│  - 3つのサービス                    │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ イントロダクション                   │
│  - タケヤデンキのサービスとは       │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ サービス3カード                      │
│  - これがタケヤデンキ               │
│  - タケヤデンキの挑戦               │
│  - 独自サービス                     │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ CTA                                  │
└─────────────────────────────────────┘
```

### サービスカードデザイン（大きめ）

```
┌──────────────────────────────────────┐
│ [大きな背景画像 - フルワイド]        │
│ [オーバーレイ]                       │
│                                      │
│ これがタケヤデンキ                   │
│ 運命の1台、届けます。                │
│                                      │
│ • 家電からリフォームまで幅広い対応   │
│ • お客様宅への訪問サービス           │
│ • 年間4,000名が来場するイベント      │
│                                      │
│ [詳細を見る →]                      │
└──────────────────────────────────────┘
```

#### スタイル
```typescript
<Box
  sx={{
    position: 'relative',
    height: { xs: '400px', md: '500px' },
    backgroundImage: 'url(/images/services/about-main.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    borderRadius: 2,
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.3s',
    '&:hover': {
      transform: 'scale(1.02)',
    },
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))',
    }
  }}
>
  <Box
    sx={{
      position: 'relative',
      zIndex: 1,
      color: 'white',
      p: { xs: 3, md: 5 },
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
    }}
  >
    <Typography variant="h3" gutterBottom>
      これがタケヤデンキ
    </Typography>
    <Typography variant="h5" gutterBottom>
      運命の1台、届けます。
    </Typography>
    <Box component="ul" sx={{ mb: 2 }}>
      {highlights.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </Box>
  </Box>
</Box>
```

---

## サービス詳細ページ（共通構造）

### /services/about (これがタケヤデンキ)

```
┌─────────────────────────────────────┐
│ ヒーロー（全画面）                   │
│  - 背景画像: 店舗の様子             │
│  - 「運命の1台、届けます。」        │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ セクション1: 営業方針                │
│  - 大きな見出し                     │
│  - 説明文                           │
│  - サイドに画像                     │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ セクション2: 達成手段                │
│  - 家電+リフォーム="2倍の幸せ"      │
│  - 説明文                           │
│  - サイドに画像（逆配置）            │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ セクション3: ご招待イベント          │
│  - 「毎年4,000人」                  │
│  - 統計情報のビジュアル化           │
│  - イベント写真                     │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 他のサービス紹介                     │
│  - 2カードで関連サービス            │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ CTA                                  │
└─────────────────────────────────────┘
```

### コンテンツセクションのデザイン

#### 左右交互レイアウト
```typescript
// 奇数セクション: 画像左、テキスト右
<Grid container spacing={6} alignItems="center">
  <Grid item xs={12} md={6}>
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <Image
        src={section.image}
        alt={section.title}
        width={600}
        height={400}
        style={{ borderRadius: 8 }}
      />
    </motion.div>
  </Grid>
  <Grid item xs={12} md={6}>
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <Typography
        variant="h3"
        gutterBottom
        sx={{ fontWeight: 700 }}
      >
        {section.heading}
      </Typography>
      <Typography
        variant="body1"
        sx={{ fontSize: '1.125rem', lineHeight: 1.8 }}
      >
        {section.content}
      </Typography>
    </motion.div>
  </Grid>
</Grid>

// 偶数セクション: テキスト左、画像右（Grid itemの順序を逆に）
```

---

### /services/challenge (タケヤデンキの挑戦)

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「こんにちは」から始まる関係     │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 店内接客                             │
│  - 大きな引用符デザイン             │
│  - 「こんにちは。」                 │
│  - 「いつもありがとうございます。」 │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 訪問対応                             │
│  - 「ちょっと見に来て！」に応える   │
│  - 訪問サービスの写真               │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 社員教育                             │
│  - キーフレーズ大きく表示           │
│  - 「熱意を込めてやろう！」         │
└─────────────────────────────────────┘
```

#### 引用符デザイン
```typescript
<Box
  sx={{
    position: 'relative',
    py: 8,
    px: { xs: 2, md: 8 },
    backgroundColor: '#F8F9FA',
    borderLeft: '8px solid',
    borderColor: 'primary.main',
  }}
>
  <Typography
    variant="h2"
    sx={{
      fontWeight: 700,
      fontStyle: 'italic',
      position: 'relative',
      '&::before': {
        content: '"\\201C"', // 開き引用符
        position: 'absolute',
        left: -40,
        top: -20,
        fontSize: '6rem',
        color: 'primary.main',
        opacity: 0.3,
      }
    }}
  >
    こんにちは。
  </Typography>
  <Typography
    variant="h2"
    sx={{ fontWeight: 700, fontStyle: 'italic' }}
  >
    いつもありがとうございます。
  </Typography>
</Box>
```

---

### /services/unique (独自サービス)

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「安心の訪問サポート」           │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 一つの信念                           │
│  - 困った時の例（5つ）              │
│  - アイコン付きリスト               │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 6つの無料サービス                    │
│  - 3x2 グリッド                     │
│  - カード形式                       │
│  - アイコン + タイトル + 説明       │
└─────────────────────────────────────┘
```

#### サービスカードグリッド
```typescript
<Grid container spacing={3}>
  {services.map((service, index) => (
    <Grid item xs={12} sm={6} md={4} key={service.service_name}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        viewport={{ once: true }}
      >
        <Card
          sx={{
            height: '100%',
            p: 3,
            transition: 'all 0.3s',
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: 8,
            }
          }}
        >
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              backgroundColor: 'primary.light',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <Icon sx={{ fontSize: 32, color: 'primary.main' }} />
          </Box>
          <Typography variant="h6" gutterBottom fontWeight={700}>
            {service.service_name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {service.subtitle || service.frequency}
          </Typography>
          <Typography variant="body2">
            {service.details}
          </Typography>
          {service.fee && (
            <Chip
              label={service.fee}
              color="primary"
              size="small"
              sx={{ mt: 2 }}
            />
          )}
        </Card>
      </motion.div>
    </Grid>
  ))}
</Grid>
```

---

## アニメーション

### ページ遷移
```typescript
// ヒーローセクションのフェードイン
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
>
  <Hero />
</motion.div>
```

### スクロールトリガー
```typescript
// 各セクションが順次表示
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, margin: "-100px" }}
>
  <Section />
</motion.div>
```

### カウントアップ（統計情報）
```typescript
// 4,000名のカウントアップ
<CountUp
  end={4000}
  duration={2.5}
  suffix="名"
  separator=","
/>
```

---

## カラー使用

### セクション背景の交互配置
```typescript
const sectionBackgrounds = [
  '#FFFFFF',      // セクション1
  '#F8F9FA',      // セクション2（薄グレー）
  '#FFFFFF',      // セクション3
  '#F8F9FA',      // セクション4
];
```

### アクセントカラー
```typescript
// 重要なポイントにオレンジ
<Typography
  variant="h4"
  sx={{ color: 'secondary.main' }} // #F3981E
>
  2倍の幸せ
</Typography>
```

---

## レスポンシブ対応

### モバイル
- ヒーロー高さ: 60vh
- 左右レイアウト → 縦積み
- 画像とテキストの順序維持

### タブレット
- ヒーロー高さ: 80vh
- サービスカード: 2カラム

### デスクトップ
- ヒーロー高さ: 100vh
- サービスカード: 3カラム

---

## 使用データ

### ページごとのJSONファイル
- 一覧: `services_index.json`
- 詳細:
  - `about_takeyadenki.json`
  - `takeyadenki_challenge.json`
  - `unique_services.json`

---

## 実装コンポーネント

```
src/components/services/
├─ ServiceHero.tsx           # ヒーローセクション
├─ ServiceCard.tsx           # サービスカード（一覧用）
├─ ContentSection.tsx        # コンテンツセクション（左右レイアウト）
├─ QuoteSection.tsx          # 引用符デザインセクション
├─ StatsDisplay.tsx          # 統計情報表示
├─ FreeServiceCard.tsx       # 無料サービスカード
└─ RelatedServices.tsx       # 関連サービス
```

---

## メタデータ

```typescript
// /services/about の例
export const metadata = {
  title: 'これがタケヤデンキ - 運命の1台を届ける | タケヤ電機株式会社',
  description: '単に家電を販売するだけでなく、お客様一人ひとりに最適な「運命の1台」をお届けします。家電からリフォームまで幅広く対応。',
  openGraph: {
    title: 'これがタケヤデンキ',
    description: '運命の1台、届けます。',
    images: ['/images/services/about-og.jpg'],
  },
};
```

---

## パフォーマンス最適化

### 画像の優先度
```typescript
// ヒーロー画像は優先読み込み
<Image
  src="/images/services/hero.jpg"
  alt="サービス"
  fill
  priority
  quality={90}
/>

// 下部の画像は遅延読み込み
<Image
  src="/images/services/detail.jpg"
  alt="詳細"
  width={600}
  height={400}
  loading="lazy"
/>
```
