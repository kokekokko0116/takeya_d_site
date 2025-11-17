# アニメーションコンポーネント

Framer Motionを使用した再利用可能なアニメーションコンポーネント集です。

## コンポーネント一覧

### 1. FadeIn
フェードインアニメーション。スクロールでビューポートに入ったときに自動的に実行されます。

### 2. SlideIn
スライドインアニメーション。指定した方向からスライドして表示されます。

### 3. ScrollReveal
スクロール位置で順次表示されるアニメーション。複数の子要素を順番にアニメーションさせます。

---

## 使用方法

### FadeIn

基本的なフェードイン：

```tsx
import FadeIn from '@/components/animations/FadeIn';
import { Typography, Box } from '@mui/material';

<FadeIn>
  <Typography variant="h2">タイトル</Typography>
</FadeIn>
```

方向を指定したフェードイン：

```tsx
<FadeIn direction="up" delay={0.2} duration={0.8}>
  <Box sx={{ p: 4 }}>
    <Typography variant="h3">上からフェードイン</Typography>
  </Box>
</FadeIn>

<FadeIn direction="left" delay={0.4}>
  <Box sx={{ p: 4 }}>
    <Typography variant="h3">左からフェードイン</Typography>
  </Box>
</FadeIn>
```

実際の使用例（トップページのセクション）：

```tsx
import FadeIn from '@/components/animations/FadeIn';
import { Container, Typography, Box } from '@mui/material';

<Container>
  <FadeIn delay={0.1}>
    <Typography variant="h2" align="center" sx={{ mb: 4 }}>
      これがタケヤデンキ
    </Typography>
  </FadeIn>
  
  <FadeIn delay={0.3} direction="up">
    <Typography variant="body1" align="center">
      1949年の創業以来、地域の皆様と共に歩んできました。
    </Typography>
  </FadeIn>
</Container>
```

---

### SlideIn

基本的なスライドイン：

```tsx
import SlideIn from '@/components/animations/SlideIn';
import { Card, CardContent, Typography } from '@mui/material';

<SlideIn direction="up">
  <Card>
    <CardContent>
      <Typography>カードコンテンツ</Typography>
    </CardContent>
  </Card>
</SlideIn>
```

カスタム距離と速度：

```tsx
<SlideIn 
  direction="right" 
  distance={100} 
  delay={0.3} 
  duration={1.0}
>
  <Box sx={{ p: 4, bgcolor: 'primary.main', color: 'white' }}>
    右から100pxスライドイン
  </Box>
</SlideIn>
```

実際の使用例（サービスカード）：

```tsx
import SlideIn from '@/components/animations/SlideIn';
import { Grid, Card, CardMedia, CardContent, Typography } from '@mui/material';

<Grid container spacing={4}>
  {services.map((service, index) => (
    <Grid item xs={12} md={4} key={service.id}>
      <SlideIn 
        direction="up" 
        delay={index * 0.1} 
        distance={50}
      >
        <Card sx={{ height: '100%' }}>
          <CardMedia
            component="img"
            image={service.image}
            alt={service.title}
          />
          <CardContent>
            <Typography variant="h5">{service.title}</Typography>
            <Typography variant="body2">{service.description}</Typography>
          </CardContent>
        </Card>
      </SlideIn>
    </Grid>
  ))}
</Grid>
```

---

### ScrollReveal

基本的な順次表示：

```tsx
import ScrollReveal from '@/components/animations/ScrollReveal';
import { Box, Typography } from '@mui/material';

<ScrollReveal stagger={0.1}>
  <Box sx={{ p: 2 }}>要素1</Box>
  <Box sx={{ p: 2 }}>要素2</Box>
  <Box sx={{ p: 2 }}>要素3</Box>
</ScrollReveal>
```

実際の使用例（統計数字のカウントアップと組み合わせ）：

```tsx
import ScrollReveal from '@/components/animations/ScrollReveal';
import { Grid, Box, Typography } from '@mui/material';

<ScrollReveal stagger={0.2}>
  {stats.map((stat, index) => (
    <Grid item xs={12} sm={4} key={index}>
      <Box sx={{ textAlign: 'center', p: 3 }}>
        <Typography variant="h3" color="primary">
          {stat.number}
        </Typography>
        <Typography variant="h6">{stat.unit}</Typography>
        <Typography variant="body2" color="text.secondary">
          {stat.label}
        </Typography>
      </Box>
    </Grid>
  ))}
</ScrollReveal>
```

店舗カードの順次表示：

```tsx
import ScrollReveal from '@/components/animations/ScrollReveal';
import { Grid, Card, CardMedia, CardContent, Typography } from '@mui/material';

<Grid container spacing={3}>
  <ScrollReveal stagger={0.15}>
    {stores.map((store) => (
      <Grid item xs={12} sm={6} md={3} key={store.id}>
        <Card>
          <CardMedia
            component="img"
            image={store.image}
            alt={store.name}
            height={200}
          />
          <CardContent>
            <Typography variant="h6">{store.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {store.address}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    ))}
  </ScrollReveal>
</Grid>
```

---

## プロパティ一覧

### FadeIn

| プロパティ | 型 | デフォルト | 説明 |
|-----------|-----|----------|------|
| `children` | `ReactNode` | 必須 | アニメーション対象の子要素 |
| `delay` | `number` | `0` | アニメーション開始までの遅延時間（秒） |
| `duration` | `number` | `0.6` | アニメーションの継続時間（秒） |
| `direction` | `'up' \| 'down' \| 'left' \| 'right'` | `'up'` | フェードインの方向 |
| `className` | `string` | `undefined` | 追加のCSSクラス名 |

### SlideIn

| プロパティ | 型 | デフォルト | 説明 |
|-----------|-----|----------|------|
| `children` | `ReactNode` | 必須 | アニメーション対象の子要素 |
| `direction` | `'up' \| 'down' \| 'left' \| 'right'` | `'up'` | スライドの方向 |
| `delay` | `number` | `0` | アニメーション開始までの遅延時間（秒） |
| `duration` | `number` | `0.8` | アニメーションの継続時間（秒） |
| `distance` | `number` | `50` | スライドする距離（ピクセル） |
| `className` | `string` | `undefined` | 追加のCSSクラス名 |

### ScrollReveal

| プロパティ | 型 | デフォルト | 説明 |
|-----------|-----|----------|------|
| `children` | `ReactNode` | 必須 | アニメーション対象の子要素（複数可） |
| `delay` | `number` | `0` | 最初の要素のアニメーション開始までの遅延時間（秒） |
| `duration` | `number` | `0.6` | 各要素のアニメーション継続時間（秒） |
| `stagger` | `number` | `0` | 子要素間の遅延時間（秒） |
| `className` | `string` | `undefined` | 追加のCSSクラス名 |

---

## ベストプラクティス

1. **パフォーマンス**: すべてのコンポーネントは `viewport={{ once: true }}` を使用しているため、一度だけアニメーションが実行されます。

2. **遅延の調整**: 複数の要素を順次表示する場合は、`stagger` または個別の `delay` を使用して自然な流れを作ります。

3. **方向の統一**: 同じセクション内では、アニメーションの方向を統一することで、視覚的な一貫性を保ちます。

4. **距離の調整**: `SlideIn` の `distance` は、要素のサイズに応じて調整します。大きい要素は少し大きめの距離を設定すると効果的です。

5. **レスポンシブ対応**: モバイルではアニメーションを簡略化するか、遅延を短くすることを検討してください。

---

## 実装例の完全版

### トップページのイントロダクションセクション

```tsx
import FadeIn from '@/components/animations/FadeIn';
import ScrollReveal from '@/components/animations/ScrollReveal';
import { Container, Typography, Box, Grid } from '@mui/material';

export default function IntroSection({ data }) {
  return (
    <Container sx={{ py: { xs: 6, md: 10 } }}>
      <FadeIn delay={0.1}>
        <Typography 
          variant="h2" 
          align="center" 
          sx={{ mb: 2 }}
        >
          {data.title}
        </Typography>
      </FadeIn>
      
      <FadeIn delay={0.3} direction="up">
        <Typography 
          variant="body1" 
          align="center" 
          sx={{ mb: 6, maxWidth: 800, mx: 'auto' }}
        >
          {data.description}
        </Typography>
      </FadeIn>
      
      <Grid container spacing={4}>
        <ScrollReveal stagger={0.2}>
          {data.stats.map((stat, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" color="primary">
                  {stat.number}
                </Typography>
                <Typography variant="h6">{stat.unit}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </ScrollReveal>
      </Grid>
    </Container>
  );
}
```

---

## トラブルシューティング

### アニメーションが実行されない

- ビューポートに入っているか確認してください（`margin: '-100px'` の設定により、要素が少し見える前にトリガーされます）
- ブラウザの開発者ツールで要素が正しくレンダリングされているか確認してください

### アニメーションが重複して実行される

- すべてのコンポーネントは `once: true` を使用しているため、通常は発生しません
- コンポーネントが再マウントされていないか確認してください

### パフォーマンスの問題

- 大量の要素にアニメーションを適用する場合は、`ScrollReveal` の `stagger` を調整してください
- 必要に応じて、アニメーションを無効化するオプションを追加することも検討できます

