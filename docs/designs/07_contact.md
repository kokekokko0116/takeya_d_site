# お問い合わせページ デザイン指示書
## URL: /contact, /contact/property, /contact/partner

---

## デザインコンセプト
**シンプルで使いやすいコンタクトフォーム**

- 迷わず入力できるフォームデザイン
- 複数の連絡手段を明示
- 安心感を与えるレイアウト

---

## お問い合わせページ (/contact)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「お問い合わせ」                 │
│  - 「お気軽にご連絡ください」       │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 連絡方法の選択                       │
│  - 電話 / メール / 来店             │
│  - 3カード                          │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 電話での問い合わせ                   │
│  - 各店舗の電話番号                 │
│  - 営業時間                         │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ メールフォーム                       │
│  - お名前                           │
│  - 電話番号                         │
│  - メールアドレス                   │
│  - お問い合わせ内容                 │
│  - 送信ボタン                       │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 店舗へのアクセス                     │
│  - 4店舗のアクセス情報              │
└─────────────────────────────────────┘
```

### 連絡方法カード

```typescript
<Grid container spacing={4} sx={{ my: 6 }}>
  {[
    {
      icon: <PhoneIcon />,
      title: '電話でのお問い合わせ',
      description: '各店舗へ直接お電話ください',
      action: '電話番号を見る',
      color: 'primary',
    },
    {
      icon: <EmailIcon />,
      title: 'メールでのお問い合わせ',
      description: 'フォームからお問い合わせ',
      action: 'フォームへ',
      color: 'secondary',
    },
    {
      icon: <StoreIcon />,
      title: '店舗へのご来店',
      description: '直接お越しください',
      action: '店舗を探す',
      color: 'success',
    },
  ].map((method) => (
    <Grid item xs={12} md={4} key={method.title}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Card
          sx={{
            p: 4,
            textAlign: 'center',
            height: '100%',
            transition: 'all 0.3s',
            cursor: 'pointer',
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: 8,
            }
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: `${method.color}.light`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 3,
            }}
          >
            {React.cloneElement(method.icon, {
              sx: { fontSize: 40, color: `${method.color}.main` }
            })}
          </Box>
          <Typography variant="h6" gutterBottom fontWeight={700}>
            {method.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            {method.description}
          </Typography>
          <Button
            variant="outlined"
            color={method.color}
            endIcon={<ArrowForwardIcon />}
          >
            {method.action}
          </Button>
        </Card>
      </motion.div>
    </Grid>
  ))}
</Grid>
```

### 電話番号セクション

```typescript
<Box sx={{ py: 6, backgroundColor: '#F8F9FA' }}>
  <Container maxWidth="lg">
    <Typography variant="h4" align="center" gutterBottom fontWeight={700}>
      電話でのお問い合わせ
    </Typography>
    <Typography
      variant="body1"
      align="center"
      color="text.secondary"
      paragraph
    >
      各店舗へ直接お電話ください
    </Typography>
    
    <Grid container spacing={3} sx={{ mt: 3 }}>
      {stores.map((store) => (
        <Grid item xs={12} sm={6} md={3} key={store.name}>
          <Paper
            elevation={2}
            sx={{
              p: 3,
              textAlign: 'center',
              transition: 'all 0.3s',
              '&:hover': {
                boxShadow: 6,
              }
            }}
          >
            <Typography variant="h6" gutterBottom fontWeight={700}>
              {store.name}
            </Typography>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              startIcon={<PhoneIcon />}
              href={`tel:${store.phone_number.replace(/-/g, '')}`}
              sx={{ my: 2 }}
            >
              {store.phone_number}
            </Button>
            <Typography variant="caption" display="block">
              営業時間: {store.business_hours}
            </Typography>
            <Typography variant="caption" display="block">
              定休日: {store.regular_holiday}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Container>
</Box>
```

### お問い合わせフォーム

```typescript
<Box sx={{ py: 8 }}>
  <Container maxWidth="md">
    <Typography variant="h4" align="center" gutterBottom fontWeight={700}>
      メールでのお問い合わせ
    </Typography>
    <Typography
      variant="body1"
      align="center"
      color="text.secondary"
      paragraph
      sx={{ mb: 4 }}
    >
      以下のフォームからお問い合わせください
    </Typography>
    
    <Paper elevation={3} sx={{ p: 4 }}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* お名前 */}
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="お名前"
              name="name"
              value={formData.name}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          
          {/* フリガナ */}
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="フリガナ"
              name="furigana"
              value={formData.furigana}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          
          {/* 電話番号 */}
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="電話番号"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              variant="outlined"
              placeholder="090-1234-5678"
            />
          </Grid>
          
          {/* メールアドレス */}
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="メールアドレス"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          
          {/* お問い合わせ種別 */}
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>お問い合わせ種別</InputLabel>
              <Select
                value={formData.category}
                label="お問い合わせ種別"
                name="category"
                onChange={handleChange}
              >
                <MenuItem value="商品について">商品について</MenuItem>
                <MenuItem value="修理・点検">修理・点検</MenuItem>
                <MenuItem value="リフォーム">リフォーム</MenuItem>
                <MenuItem value="その他">その他</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          
          {/* お問い合わせ内容 */}
          <Grid item xs={12}>
            <TextField
              required
              fullWidth
              label="お問い合わせ内容"
              name="message"
              multiline
              rows={6}
              value={formData.message}
              onChange={handleChange}
              variant="outlined"
              placeholder="お問い合わせ内容を詳しくご記入ください"
            />
          </Grid>
          
          {/* プライバシーポリシー */}
          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.agreedToPolicy}
                  onChange={handleChange}
                  name="agreedToPolicy"
                  color="primary"
                />
              }
              label={
                <Typography variant="body2">
                  <Link href="/privacy" underline="hover">
                    プライバシーポリシー
                  </Link>
                  に同意する
                </Typography>
              }
            />
          </Grid>
          
          {/* 送信ボタン */}
          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              disabled={!formData.agreedToPolicy || isSubmitting}
              sx={{ py: 1.5 }}
            >
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                '送信する'
              )}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
    
    {/* 注意事項 */}
    <Alert severity="info" sx={{ mt: 3 }}>
      <AlertTitle>ご注意</AlertTitle>
      • 回答までに2〜3営業日いただく場合がございます。
      <br />
      • お急ぎの場合は、お電話でのお問い合わせをお願いいたします。
    </Alert>
  </Container>
</Box>
```

---

## 店舗物件募集ページ (/contact/property)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「店舗物件募集」                 │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 募集要項                             │
│  - エリア、立地条件、契約条件       │
│  - テーブル形式                     │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 店舗写真ギャラリー                   │
│  - 既存店舗の外観                   │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 応募フォーム                         │
│  - 物件情報入力                     │
└─────────────────────────────────────┘
```

### 募集要項テーブル

```typescript
<TableContainer component={Paper} sx={{ mt: 4 }}>
  <Table>
    <TableBody>
      {[
        { label: '募集エリア', value: propertyData.target_area },
        { 
          label: '立地条件', 
          value: (
            <Box>
              <Typography variant="body2" paragraph>
                {propertyData.location_requirements.property_types.join('、')}
              </Typography>
              <Typography variant="body2">
                計画建物: {propertyData.location_requirements.planned_building_size}
              </Typography>
            </Box>
          )
        },
        { 
          label: '契約条件', 
          value: propertyData.contract_conditions.join(' または ')
        },
      ].map((row) => (
        <TableRow key={row.label}>
          <TableCell
            component="th"
            scope="row"
            sx={{
              fontWeight: 700,
              backgroundColor: '#F8F9FA',
              width: '30%',
            }}
          >
            {row.label}
          </TableCell>
          <TableCell>{row.value}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>
```

---

## 協力業者募集ページ (/contact/partner)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーロー                             │
│  - 「協力業者様募集」               │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 募集対象・業務内容                   │
│  - 資格、業務内容、支払体系         │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 働き方の特徴                         │
│  - 3つの特徴をカードで表示          │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 応募フォーム                         │
└─────────────────────────────────────┘
```

### 働き方の特徴カード

```typescript
<Grid container spacing={3} sx={{ my: 4 }}>
  {[
    {
      title: '柔軟な働き方',
      description: partnerData.work_features.flexibility,
      icon: <FlexibleIcon />,
    },
    {
      title: '無理のない仕事量',
      description: partnerData.work_features.workload,
      icon: <WorkloadIcon />,
    },
    {
      title: '幅広い対応',
      description: partnerData.work_features.scope,
      icon: <ScopeIcon />,
    },
  ].map((feature) => (
    <Grid item xs={12} md={4} key={feature.title}>
      <Card
        sx={{
          p: 3,
          height: '100%',
          textAlign: 'center',
          borderTop: '4px solid',
          borderColor: 'primary.main',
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
            mx: 'auto',
            mb: 2,
          }}
        >
          {feature.icon}
        </Box>
        <Typography variant="h6" gutterBottom fontWeight={700}>
          {feature.title}
        </Typography>
        <Typography variant="body2">
          {feature.description}
        </Typography>
      </Card>
    </Grid>
  ))}
</Grid>
```

---

## アニメーション

### フォーム入力フィールド
```typescript
// フォーカス時のアニメーション
<TextField
  sx={{
    '& .MuiOutlinedInput-root': {
      transition: 'all 0.3s',
      '&:hover': {
        transform: 'translateY(-2px)',
      },
      '&.Mui-focused': {
        transform: 'translateY(-2px)',
        boxShadow: 2,
      }
    }
  }}
/>
```

### 送信完了アニメーション
```typescript
// 送信成功時
<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ type: 'spring', stiffness: 200 }}
>
  <Alert severity="success">
    <AlertTitle>送信完了</AlertTitle>
    お問い合わせありがとうございます。
  </Alert>
</motion.div>
```

---

## フォームバリデーション

```typescript
const validateForm = (data: FormData) => {
  const errors: Record<string, string> = {};
  
  // お名前
  if (!data.name.trim()) {
    errors.name = 'お名前を入力してください';
  }
  
  // 電話番号
  const phoneRegex = /^0\d{1,4}-\d{1,4}-\d{4}$/;
  if (!phoneRegex.test(data.phone)) {
    errors.phone = '正しい電話番号を入力してください';
  }
  
  // メールアドレス
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    errors.email = '正しいメールアドレスを入力してください';
  }
  
  // お問い合わせ内容
  if (data.message.length < 10) {
    errors.message = '10文字以上入力してください';
  }
  
  return errors;
};
```

---

## 使用データ

- `/contact`: `contact_inquiry.json`
- `/contact/property`: `property_recruitment.json`
- `/contact/partner`: `partner_recruitment.json`

---

## 実装コンポーネント

```
src/components/contact/
├─ ContactMethod.tsx         # 連絡方法カード
├─ PhoneList.tsx             # 電話番号一覧
├─ ContactForm.tsx           # お問い合わせフォーム
├─ PropertyForm.tsx          # 物件募集フォーム
├─ PartnerForm.tsx           # 協力業者募集フォーム
└─ FormSuccess.tsx           # 送信完了メッセージ
```

---

## メタデータ

```typescript
// /contact
export const metadata = {
  title: 'お問い合わせ | タケヤ電機株式会社',
  description: '商品のご相談、修理、リフォームなど、お気軽にお問い合わせください。電話、メール、ご来店にて承ります。',
};
```

---

## アクセシビリティ

### フォームのアクセシビリティ
```typescript
<TextField
  id="name"
  label="お名前"
  required
  aria-required="true"
  aria-describedby="name-helper"
  helperText="姓名を入力してください"
/>
```

### エラーメッセージ
```typescript
{errors.name && (
  <Alert severity="error" role="alert">
    {errors.name}
  </Alert>
)}
```
