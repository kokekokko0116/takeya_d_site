# ニュース・イベントページ デザイン指示書
## URL: /news (一覧), /news/events (イベント詳細)

---

## デザインコンセプト
**情報を見やすく、楽しく伝えるカードデザイン**

- グリッドレイアウトで情報を整理
- カテゴリー別の色分け
- イベントカレンダーで視覚的に表現

---

## ニュース一覧ページ (/news)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「お知らせ・イベント」           │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ カテゴリーフィルター                 │
│  - すべて / お知らせ / イベント     │
│  - タブ形式                         │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ ニュースカードグリッド               │
│  - 3カラム（PC）                    │
│  - 日付 / カテゴリー / タイトル     │
│  - サムネイル画像                   │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ ページネーション                     │
└─────────────────────────────────────┘
```

### ニュースカードデザイン

```typescript
<Card
  sx={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.3s',
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: 8,
    }
  }}
>
  {/* サムネイル画像 */}
  <CardMedia
    component="img"
    height="200"
    image={news.image || '/images/news/default.jpg'}
    alt={news.title}
  />
  
  {/* カテゴリーバッジ */}
  <Box
    sx={{
      position: 'absolute',
      top: 16,
      left: 16,
    }}
  >
    <Chip
      label={news.category}
      size="small"
      sx={{
        backgroundColor: getCategoryColor(news.category),
        color: 'white',
        fontWeight: 600,
      }}
    />
  </Box>
  
  <CardContent sx={{ flexGrow: 1 }}>
    {/* 日付 */}
    <Typography
      variant="caption"
      color="text.secondary"
      sx={{ display: 'flex', alignItems: 'center', mb: 1 }}
    >
      <CalendarIcon sx={{ fontSize: 16, mr: 0.5 }} />
      {formatDate(news.date)}
    </Typography>
    
    {/* タイトル */}
    <Typography
      variant="h6"
      gutterBottom
      sx={{
        fontWeight: 600,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
      }}
    >
      {news.title}
    </Typography>
    
    {/* 抜粋 */}
    {news.excerpt && (
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
        }}
      >
        {news.excerpt}
      </Typography>
    )}
  </CardContent>
  
  {/* 続きを読むリンク */}
  <CardActions>
    <Button
      size="small"
      endIcon={<ArrowForwardIcon />}
      sx={{ ml: 'auto' }}
    >
      続きを読む
    </Button>
  </CardActions>
</Card>
```

### カテゴリー色分け

```typescript
function getCategoryColor(category: string): string {
  const colors = {
    'お知らせ': '#1E51A2',      // Primary
    'イベント': '#F3981E',      // Secondary
    'キャンペーン': '#FF6B6B',  // Accent
    'セール': '#27AE60',        // Success
  };
  return colors[category] || '#757575';
}
```

### カテゴリータブ

```typescript
<Tabs
  value={selectedCategory}
  onChange={handleCategoryChange}
  centered
  sx={{
    mb: 4,
    borderBottom: 1,
    borderColor: 'divider',
  }}
>
  <Tab label="すべて" value="all" />
  <Tab label="お知らせ" value="news" />
  <Tab label="イベント" value="events" />
  <Tab label="キャンペーン" value="campaign" />
</Tabs>

{/* フィルター済みニュース */}
<Grid container spacing={3}>
  {filteredNews.map((news, index) => (
    <Grid item xs={12} sm={6} md={4} key={news.id}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <NewsCard data={news} />
      </motion.div>
    </Grid>
  ))}
</Grid>
```

---

## イベント・セール詳細ページ (/news/events)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「年間イベント・セール」         │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 概要説明                             │
│  - 年4回の大型セール                │
│  - DMセールとの連動                 │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 年間カレンダー                       │
│  - 12ヶ月のタイムライン             │
│  - 各月のイベントを表示             │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 主要イベント詳細                     │
│  - 大きなカード                     │
│  - 写真 + 説明                      │
└─────────────────────────────────────┘
```

### 年間カレンダーデザイン

```typescript
<Box sx={{ py: 8 }}>
  <Typography variant="h3" align="center" gutterBottom fontWeight={700}>
    年間イベントカレンダー
  </Typography>
  
  <Grid container spacing={2} sx={{ mt: 4 }}>
    {annualEvents.map((month, index) => (
      <Grid item xs={6} sm={4} md={3} lg={2} key={month.month}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          viewport={{ once: true }}
        >
          <Paper
            elevation={month.events.length > 0 ? 4 : 1}
            sx={{
              p: 2,
              textAlign: 'center',
              height: '100%',
              backgroundColor: month.events.length > 0 ? '#F8F9FA' : 'white',
              border: '2px solid',
              borderColor: month.events.length > 0 ? 'primary.main' : 'grey.200',
              transition: 'all 0.3s',
              '&:hover': {
                borderColor: 'primary.main',
                transform: month.events.length > 0 ? 'scale(1.05)' : 'none',
              }
            }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
              color={month.events.length > 0 ? 'primary.main' : 'text.secondary'}
            >
              {month.month}月
            </Typography>
            
            {month.events.length > 0 && (
              <Box sx={{ mt: 1 }}>
                {month.events.map((event) => (
                  <Chip
                    key={event.event_name}
                    label={event.event_name}
                    size="small"
                    sx={{ mt: 0.5, fontSize: '0.7rem' }}
                  />
                ))}
              </Box>
            )}
          </Paper>
        </motion.div>
      </Grid>
    ))}
  </Grid>
</Box>
```

### 主要イベントセクション

```typescript
// 4つの大型セール
<Box sx={{ py: 8 }}>
  <Typography variant="h3" align="center" gutterBottom fontWeight={700}>
    主要セール
  </Typography>
  
  <Grid container spacing={4} sx={{ mt: 4 }}>
    {majorSales.map((sale, index) => (
      <Grid item xs={12} md={6} key={sale.name}>
        <motion.div
          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <Card
            sx={{
              overflow: 'hidden',
              position: 'relative',
              height: 300,
              '&:hover img': {
                transform: 'scale(1.1)',
              }
            }}
          >
            <CardMedia
              component="img"
              height="300"
              image={`/images/events/${sale.slug}.jpg`}
              alt={sale.name}
              sx={{
                transition: 'transform 0.5s',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                p: 3,
                color: 'white',
              }}
            >
              <Typography variant="h5" fontWeight={700}>
                {sale.name}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {sale.period}
              </Typography>
            </Box>
          </Card>
        </motion.div>
      </Grid>
    ))}
  </Grid>
</Box>
```

### お得意様特別ご招待会（目玉イベント）

```typescript
<Box
  sx={{
    py: 10,
    background: 'linear-gradient(135deg, #1E51A2 0%, #3D7AC7 100%)',
    color: 'white',
    textAlign: 'center',
  }}
>
  <Container maxWidth="md">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <Typography variant="h3" gutterBottom fontWeight={700}>
        お得意様特別ご招待会
      </Typography>
      
      <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
        毎年約1,000組のお客様にご来場
      </Typography>
      
      <Typography variant="body1" sx={{ mt: 3, lineHeight: 1.8 }}>
        1998年よりスタートした年に1度のメインイベント。
        会場限定のお得な商品も多数あり。
        ガラガラ抽選会やイベント企画などお楽しみ企画が盛りだくさん！
      </Typography>
      
      {/* 統計カウントアップ */}
      <Grid container spacing={4} sx={{ mt: 4 }}>
        <Grid item xs={12} md={4}>
          <Typography variant="h2" fontWeight={700}>
            <CountUp end={1998} duration={2} />
          </Typography>
          <Typography variant="body2">開始年</Typography>
        </Grid>
        <Grid item xs={12} md={4}>
          <Typography variant="h2" fontWeight={700}>
            <CountUp end={1000} duration={2} suffix="組" />
          </Typography>
          <Typography variant="body2">年間来場者</Typography>
        </Grid>
        <Grid item xs={12} md={4}>
          <Typography variant="h2" fontWeight={700}>
            <CountUp end={2} duration={2} suffix="日間" />
          </Typography>
          <Typography variant="body2">開催期間</Typography>
        </Grid>
      </Grid>
    </motion.div>
  </Container>
</Box>
```

---

## アニメーション

### カードのスタッガー表示
```typescript
<Grid container spacing={3}>
  {news.map((item, index) => (
    <Grid item xs={12} sm={6} md={4} key={item.id}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        viewport={{ once: true }}
      >
        <NewsCard data={item} />
      </motion.div>
    </Grid>
  ))}
</Grid>
```

### カレンダーのアニメーション
```typescript
// 月ごとに順次表示
{months.map((month, index) => (
  <motion.div
    key={month.month}
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{
      delay: index * 0.05,
      type: 'spring',
      stiffness: 100,
    }}
    viewport={{ once: true }}
  >
    <MonthCard data={month} />
  </motion.div>
))}
```

---

## レスポンシブ対応

### ニュースカードグリッド
- モバイル: 1カラム
- タブレット: 2カラム
- PC: 3カラム

### カレンダー
- モバイル: 2カラム (6ヶ月ずつ)
- タブレット: 3カラム (4ヶ月ずつ)
- PC: 6カラム (2ヶ月ずつ)

---

## 使用データ

### ページごとのJSONファイル
- 一覧: `news_index.json` (新規作成必要)
- イベント詳細: `events_sales.json`

### news_index.json の構造例
```json
{
  "page_title": "お知らせ・イベント",
  "news": [
    {
      "id": "1",
      "date": "2019-07-01",
      "category": "お知らせ",
      "title": "当社は創業70周年を迎えました",
      "excerpt": "1949年の創業から70年...",
      "image": "/images/news/70th.jpg",
      "link": "/news/70th-anniversary"
    }
  ]
}
```

---

## 実装コンポーネント

```
src/components/news/
├─ NewsCard.tsx              # ニュースカード
├─ NewsGrid.tsx              # ニュース一覧グリッド
├─ CategoryTabs.tsx          # カテゴリータブ
├─ EventCalendar.tsx         # 年間カレンダー
├─ MonthCard.tsx             # 月カード
├─ MajorSaleCard.tsx         # 主要セールカード
└─ FeaturedEvent.tsx         # 目玉イベント
```

---

## カラーリング

### カテゴリー別
```typescript
const categoryColors = {
  'お知らせ': {
    bg: '#1E51A2',
    text: 'white',
  },
  'イベント': {
    bg: '#F3981E',
    text: 'white',
  },
  'キャンペーン': {
    bg: '#FF6B6B',
    text: 'white',
  },
  'セール': {
    bg: '#27AE60',
    text: 'white',
  },
};
```

---

## メタデータ

```typescript
// /news
export const metadata = {
  title: 'お知らせ・イベント | タケヤ電機株式会社',
  description: '最新のお知らせ、イベント情報、セール情報をお届けします。',
};

// /news/events
export const metadata = {
  title: '年間イベント・セール情報 | タケヤ電機株式会社',
  description: '年4回の大型セール、お得意様特別ご招待会など、年間イベントカレンダーをご紹介。',
};
```

---

## パフォーマンス最適化

### 画像の遅延読み込み
```typescript
<Image
  src={news.image}
  alt={news.title}
  width={400}
  height={250}
  loading="lazy"
  placeholder="blur"
  blurDataURL={news.blurDataURL}
/>
```

### ページネーション
```typescript
// 一度に表示する件数を制限
const itemsPerPage = 12;
const displayedNews = news.slice(
  (currentPage - 1) * itemsPerPage,
  currentPage * itemsPerPage
);
```
