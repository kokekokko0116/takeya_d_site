# 会社案内ページ デザイン指示書
## URL: /company (トップ), /company/outline, /company/vision, /company/strategy

---

## デザインコンセプト
**信頼感と透明性を伝えるプロフェッショナルなデザイン**

- タイムラインで歴史を可視化
- 数字とビジュアルで実績を表現
- メルカリ風の大胆さと企業の堅実さを両立

---

## 会社案内トップ (/company)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーローセクション                   │
│  - 「タケヤ電機について」           │
│  - 70年の歴史                       │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 3つのセクションへの導線              │
│  - 会社概要                         │
│  - 企業理念                         │
│  - 経営戦略                         │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 数字で見るタケヤデンキ               │
│  - 創業年、社員数、店舗数など       │
└─────────────────────────────────────┘
```

---

## 会社概要ページ (/company/outline)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「会社概要」                     │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 代表メッセージ                       │
│  - 大きな社長写真（左）             │
│  - メッセージ本文（右）             │
│  - 引用符デザイン                   │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 未来への展望                         │
│  - 3つのポイント                    │
│  - カード形式                       │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 会社情報                             │
│  - 2カラムレイアウト                │
│  - 会社名、所在地、設立日等         │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 代表プロフィール                     │
│  - タイムライン形式                 │
│  - 経歴を時系列で表示               │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 沿革                                 │
│  - 縦型タイムライン                 │
│  - 重要な年度をハイライト           │
└─────────────────────────────────────┘
```

### 代表メッセージセクション

```typescript
<Grid container spacing={6} alignItems="center" sx={{ py: 10 }}>
  <Grid item xs={12} md={5}>
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <Box
        sx={{
          position: 'relative',
          borderRadius: 2,
          overflow: 'hidden',
          boxShadow: 8,
        }}
      >
        <Image
          src="/images/company/president.jpg"
          alt="代表取締役社長 対馬 誉仁"
          width={500}
          height={600}
          style={{ objectFit: 'cover' }}
        />
      </Box>
    </motion.div>
  </Grid>
  <Grid item xs={12} md={7}>
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          fontWeight: 700,
          position: 'relative',
          pl: 3,
          '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 4,
            backgroundColor: 'primary.main',
          }
        }}
      >
        ごあいさつ
      </Typography>
      <Box
        component="blockquote"
        sx={{
          borderLeft: '4px solid',
          borderColor: 'secondary.main',
          pl: 3,
          my: 3,
          fontStyle: 'italic',
          fontSize: '1.25rem',
        }}
      >
        <Typography variant="h6" paragraph>
          {greeting.philosophy}
        </Typography>
      </Box>
      <Typography variant="body1" paragraph sx={{ lineHeight: 1.8 }}>
        {greeting.message}
      </Typography>
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, textAlign: 'right', mt: 4 }}
      >
        代表取締役社長 {greeting.signature}
      </Typography>
    </motion.div>
  </Grid>
</Grid>
```

### 会社情報セクション

```typescript
<Grid container spacing={4}>
  <Grid item xs={12} md={6}>
    <Paper elevation={0} sx={{ p: 4, backgroundColor: '#F8F9FA' }}>
      <Typography variant="h5" gutterBottom fontWeight={700}>
        基本情報
      </Typography>
      <Box component="dl" sx={{ mt: 3 }}>
        {[
          { term: '会社名', description: companyData.company_name },
          { term: '代表者', description: companyData.representative },
          { term: '設立', description: companyData.established },
          { term: '資本金', description: companyData.capital },
        ].map((item) => (
          <Box key={item.term} sx={{ mb: 2 }}>
            <Typography
              component="dt"
              variant="subtitle2"
              color="text.secondary"
            >
              {item.term}
            </Typography>
            <Typography component="dd" variant="body1" fontWeight={500}>
              {item.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  </Grid>
  <Grid item xs={12} md={6}>
    <Paper elevation={0} sx={{ p: 4, backgroundColor: '#F8F9FA' }}>
      <Typography variant="h5" gutterBottom fontWeight={700}>
        所在地・連絡先
      </Typography>
      <Box sx={{ mt: 3 }}>
        <Typography variant="body1" paragraph>
          {companyData.address}
        </Typography>
        <Typography variant="body1">
          TEL: {companyData.tel}
        </Typography>
        <Typography variant="body1">
          FAX: {companyData.fax}
        </Typography>
      </Box>
    </Paper>
  </Grid>
</Grid>
```

### 沿革タイムライン

```typescript
<Box sx={{ maxWidth: 1000, mx: 'auto', py: 8 }}>
  <Typography variant="h3" align="center" gutterBottom fontWeight={700}>
    沿革
  </Typography>
  
  <Box sx={{ position: 'relative', mt: 6 }}>
    {/* 縦線 */}
    <Box
      sx={{
        position: 'absolute',
        left: { xs: 20, md: '50%' },
        top: 0,
        bottom: 0,
        width: 2,
        backgroundColor: 'primary.light',
      }}
    />
    
    {chronology.map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
            mb: 4,
            position: 'relative',
          }}
        >
          {/* 年号 */}
          <Box
            sx={{
              position: 'absolute',
              left: { xs: 20, md: '50%' },
              transform: { md: 'translateX(-50%)' },
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: 'primary.main',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '1.25rem',
              zIndex: 1,
            }}
          >
            {item.year}
          </Box>
          
          {/* コンテンツ */}
          <Paper
            elevation={2}
            sx={{
              p: 3,
              ml: { xs: 12, md: index % 2 === 0 ? 0 : 'auto' },
              mr: { md: index % 2 === 0 ? 'auto' : 0 },
              maxWidth: { md: '45%' },
              backgroundColor: 'white',
            }}
          >
            <Typography variant="caption" color="text.secondary">
              {item.era} / {item.month}月
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              {item.event}
            </Typography>
          </Paper>
        </Box>
      </motion.div>
    ))}
  </Box>
</Box>
```

---

## 企業理念ページ (/company/vision)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「企業理念」                     │
│  - モットー                         │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 会社モットー                         │
│  - 大きく表示                       │
│  - 2つの柱                          │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 5つの行動指針                        │
│  - アコーディオン or タブ形式       │
│  - 各指針の詳細説明                 │
└─────────────────────────────────────┘
```

### 行動指針カード

```typescript
<Grid container spacing={4}>
  {actionPrinciples.map((principle, index) => (
    <Grid item xs={12} md={6} key={principle.principle}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        viewport={{ once: true }}
      >
        <Card
          sx={{
            height: '100%',
            p: 4,
            borderTop: '4px solid',
            borderColor: index % 2 === 0 ? 'primary.main' : 'secondary.main',
            transition: 'all 0.3s',
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: 8,
            }
          }}
        >
          <Typography
            variant="h5"
            gutterBottom
            fontWeight={700}
            color={index % 2 === 0 ? 'primary.main' : 'secondary.main'}
          >
            {principle.principle}
          </Typography>
          <Typography
            variant="body1"
            paragraph
            sx={{
              fontWeight: 600,
              fontSize: '1.1rem',
              borderLeft: '3px solid',
              borderColor: 'grey.300',
              pl: 2,
              my: 2,
            }}
          >
            {principle.description}
          </Typography>
          <Box component="ul" sx={{ pl: 2 }}>
            {principle.details.map((detail, i) => (
              <Typography
                component="li"
                key={i}
                variant="body2"
                sx={{ mb: 1, lineHeight: 1.7 }}
              >
                {detail}
              </Typography>
            ))}
          </Box>
        </Card>
      </motion.div>
    </Grid>
  ))}
</Grid>
```

---

## 経営戦略ページ (/company/strategy)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「経営戦略」                     │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ タケヤデンキで買うことの価値         │
│  - 3つの価値を大きく表示            │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 6つの戦略的取り組み                  │
│  - 3x2 グリッド                     │
│  - アイコン + 説明                  │
└─────────────────────────────────────┘
```

### 3つの価値セクション

```typescript
<Box sx={{ py: 10 }}>
  <Typography variant="h3" align="center" gutterBottom fontWeight={700}>
    タケヤデンキで買うことの価値
  </Typography>
  
  <Grid container spacing={6} sx={{ mt: 4 }}>
    {coreValues.map((value, index) => (
      <Grid item xs={12} md={4} key={value.title}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.2 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              textAlign: 'center',
              p: 4,
              height: '100%',
              background: `linear-gradient(135deg, ${
                index === 0 ? '#FF6B6B' : index === 1 ? '#F3981E' : '#1E51A2'
              } 0%, ${
                index === 0 ? '#FF8E8E' : index === 1 ? '#FFB84D' : '#3D7AC7'
              } 100%)`,
              borderRadius: 3,
              color: 'white',
              boxShadow: 4,
            }}
          >
            <Typography variant="h4" gutterBottom fontWeight={700}>
              {value.title}
            </Typography>
            <Typography variant="body1" sx={{ mt: 2, lineHeight: 1.8 }}>
              {value.description}
            </Typography>
          </Box>
        </motion.div>
      </Grid>
    ))}
  </Grid>
</Box>
```

### 戦略的取り組みグリッド

```typescript
<Grid container spacing={3}>
  {strategicInitiatives.map((initiative, index) => (
    <Grid item xs={12} sm={6} md={4} key={initiative.initiative}>
      <Card
        sx={{
          p: 3,
          height: '100%',
          borderLeft: '4px solid',
          borderColor: 'primary.main',
          transition: 'all 0.3s',
          '&:hover': {
            borderColor: 'secondary.main',
            transform: 'translateX(8px)',
          }
        }}
      >
        <Chip
          label={initiative.category}
          size="small"
          color="primary"
          sx={{ mb: 2 }}
        />
        <Typography variant="h6" gutterBottom fontWeight={600}>
          {initiative.initiative}
        </Typography>
      </Card>
    </Grid>
  ))}
</Grid>
```

---

## アニメーション

### フェードイン + スライド
```typescript
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, margin: "-100px" }}
>
  <Section />
</motion.div>
```

### タイムラインの順次表示
```typescript
{items.map((item, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
  >
    <TimelineItem data={item} />
  </motion.div>
))}
```

---

## 使用データ

- `/company`: `company_index.json` (新規作成必要)
- `/company/outline`: `company_outline.json`
- `/company/vision`: `company_vision.json`
- `/company/strategy`: `company_strategy.json`

---

## 実装コンポーネント

```
src/components/company/
├─ CompanyHero.tsx           # ヒーロー
├─ PresidentMessage.tsx      # 代表メッセージ
├─ CompanyInfo.tsx           # 会社情報
├─ Timeline.tsx              # タイムライン（沿革・経歴）
├─ VisionCard.tsx            # 企業理念カード
├─ StrategyCard.tsx          # 経営戦略カード
├─ CoreValues.tsx            # 3つの価値
└─ StatsSection.tsx          # 数字で見る
```

---

## カラーリング

### セクション背景
```typescript
outline: ['#FFFFFF', '#F8F9FA', '#FFFFFF', '#1E51A2'] // 最後はダークセクション
vision: ['#FFFFFF', '#F8F9FA', '#FFFFFF']
strategy: ['#FFFFFF', グラデーション背景, '#F8F9FA']
```

### アクセント
- タイムラインの年号: Primary
- 行動指針: Primary と Secondary を交互
- 戦略カード: Primary

---

## メタデータ

```typescript
// /company/outline
export const metadata = {
  title: '会社概要 | タケヤ電機株式会社',
  description: '1949年創業、香川県の地域密着型家電販売店。会社情報、代表メッセージ、沿革をご紹介。',
};

// /company/vision
export const metadata = {
  title: '企業理念 | タケヤ電機株式会社',
  description: '「常に親切、常に熱心、常に正直」をモットーに、5つの行動指針で日々の業務に取り組んでいます。',
};

// /company/strategy
export const metadata = {
  title: '経営戦略 | タケヤ電機株式会社',
  description: 'タケヤデンキで買うことの価値と、6つの戦略的取り組みをご紹介。',
};
```
