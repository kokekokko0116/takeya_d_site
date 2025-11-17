# タケヤ電機 採用ページ設計書
## 参考: メルカリ採用サイト (https://careers.mercari.com/)

---

## メルカリ採用サイトの優れた要素

### 1. **大胆なヒーローセクション**
- 全画面ビジュアル
- 動画または大きな画像
- シンプルで力強いキャッチコピー
- スクロールを促すアニメーション

### 2. **ストーリー性のある構成**
- 企業の価値観 → 働く環境 → 社員紹介 → 募集職種
- ユーザーの理解を深めながら進む設計

### 3. **視覚的な社員紹介**
- 大きな写真
- インタビュー形式
- 人物にフォーカス

### 4. **モダンなデザイン要素**
- 大胆な余白
- カードデザイン
- スクロールアニメーション
- パララックス効果

### 5. **明確なCTA（行動喚起）**
- 各セクションに応募導線
- 目立つボタンデザイン

---

## タケヤ電機採用ページへの適用

### ページ構成（推奨フロー）

```
┌─────────────────────────────────┐
│ 1. ヒーローセクション              │
│    - フルスクリーン画像/動画       │
│    - 「熱意を込めてやろう！」      │
└─────────────────────────────────┘
           ↓ スクロール
┌─────────────────────────────────┐
│ 2. 代表メッセージ                 │
│    - 対馬社長の写真               │
│    - 「楽しんで仕事をする」        │
│    - 3つの求める要素（心・体・頭） │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│ 3. タケヤデンキの魅力             │
│    - 3カラムカード                │
│    - アイコン + 説明              │
│    - スクロールで順次表示         │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│ 4. 社員インタビュー               │
│    - 大きな写真                   │
│    - 名前・入社年・メッセージ     │
│    - スライダー形式               │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│ 5. 数字で見るタケヤデンキ         │
│    - 創業年数、社員数             │
│    - 店舗数、お客様来場数         │
│    - カウントアップアニメーション │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│ 6. 募集職種                       │
│    - 正社員 / パート              │
│    - カード形式                   │
│    - 詳細ページへのリンク         │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│ 7. 応募フロー                     │
│    - ステップバイステップ表示     │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│ 8. CTA（お問い合わせ）            │
│    - 大きなボタン                 │
│    - 電話番号                     │
└─────────────────────────────────┘
```

---

## デザイン仕様（メルカリ風）

### カラーリング
```typescript
const recruitTheme = {
  // タケヤ電機カラーを活かしつつメルカリ風に
  primary: '#1E51A2',      // メインカラー（青）
  secondary: '#F3981E',    // サブカラー（オレンジ）
  accent: '#FF6B6B',       // アクセント（CTAボタン用）
  
  background: {
    white: '#FFFFFF',
    lightGray: '#F8F9FA',
    darkSection: '#1A1A1A', // メルカリ風ダークセクション
  },
  
  text: {
    primary: '#2C3E50',
    secondary: '#7F8C8D',
    light: '#FFFFFF',
  }
}
```

### タイポグラフィ
```typescript
const typography = {
  hero: {
    fontSize: { xs: '2.5rem', md: '4rem', lg: '5rem' },
    fontWeight: 700,
    lineHeight: 1.2,
  },
  sectionTitle: {
    fontSize: { xs: '2rem', md: '3rem' },
    fontWeight: 700,
    lineHeight: 1.3,
  },
  body: {
    fontSize: { xs: '1rem', md: '1.125rem' },
    lineHeight: 1.8,
  }
}
```

### レイアウト
```typescript
const layout = {
  // メルカリ風の大胆な余白
  sectionPadding: { xs: '60px 20px', md: '120px 40px' },
  
  // コンテナ幅
  maxWidth: '1200px',
  
  // カード間隔
  cardGap: { xs: '20px', md: '40px' },
}
```

---

## セクション別デザイン詳細

### 1. ヒーローセクション

#### デザイン要素
```
┌──────────────────────────────────────┐
│                                      │
│         [背景: 店舗の活気ある写真]    │
│                                      │
│                                      │
│         熱意を込めてやろう！          │
│      やれば熱意が湧いてくる。         │
│                                      │
│         [応募する ボタン]             │
│                                      │
│         ↓ スクロール示唆              │
│                                      │
└──────────────────────────────────────┘
```

#### 実装ポイント
- `height: 100vh` で全画面表示
- 背景画像にオーバーレイ（暗めの透過）
- テキストは中央配置、白文字
- Framer Motionでフェードイン
- スクロールアイコンがバウンスアニメーション

#### コード例
```typescript
<Box
  sx={{
    height: '100vh',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: 'url(/images/hero-bg.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    }
  }}
>
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
  >
    <Typography variant="h1" color="white" align="center">
      熱意を込めてやろう！
    </Typography>
    <Typography variant="h2" color="white" align="center">
      やれば熱意が湧いてくる。
    </Typography>
  </motion.div>
</Box>
```

---

### 2. 代表メッセージセクション

#### デザイン要素
```
┌──────────────────────────────────────┐
│                                      │
│  [社長写真]    楽しんで仕事をする    │
│   (左側)      がすべての原点         │
│                                      │
│               メッセージ本文...       │
│                                      │
│               代表取締役社長          │
│               対馬 誉仁               │
└──────────────────────────────────────┘
```

#### 実装ポイント
- 2カラムレイアウト（PC）、1カラム（SP）
- 左側に大きな写真、右側にテキスト
- 引用符のデザイン要素
- スクロールで左右からスライドイン

---

### 3. タケヤデンキの魅力（3つの価値）

#### デザイン要素
```
┌──────────────────────────────────────┐
│                                      │
│        タケヤデンキで働く魅力         │
│                                      │
│  ┌──────┐  ┌──────┐  ┌──────┐     │
│  │ 心   │  │ 体   │  │ 頭   │     │
│  │アイコン│  │アイコン│  │アイコン│     │
│  │説明   │  │説明   │  │説明   │     │
│  └──────┘  └──────┘  └──────┘     │
│                                      │
└──────────────────────────────────────┘
```

#### 実装ポイント
- 3カラムグリッド（PC）、1カラム（SP）
- カードデザイン
- ホバーで浮き上がる（elevation変更）
- スクロールで順次フェードイン

#### コード例
```typescript
<Grid container spacing={4}>
  {values.map((value, index) => (
    <Grid item xs={12} md={4} key={index}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.2 }}
        viewport={{ once: true }}
      >
        <Card
          sx={{
            p: 4,
            height: '100%',
            transition: 'all 0.3s',
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: 8,
            }
          }}
        >
          <Icon sx={{ fontSize: 60, color: 'primary.main' }} />
          <Typography variant="h5">{value.title}</Typography>
          <Typography>{value.description}</Typography>
        </Card>
      </motion.div>
    </Grid>
  ))}
</Grid>
```

---

### 4. 社員インタビュー

#### デザイン要素（メルカリ風）
```
┌──────────────────────────────────────┐
│                                      │
│      [大きな社員写真（全幅）]         │
│                                      │
│      名前: 佐々木 博章               │
│      入社: 2004年                    │
│                                      │
│      「未経験から家電業界に...」     │
│                                      │
│      < 前へ    次へ >                │
│                                      │
└──────────────────────────────────────┘
```

#### 実装ポイント
- フルワイドの背景画像
- オーバーレイでテキストを読みやすく
- スライダー機能（Swiper or MUI）
- 左右ナビゲーション

---

### 5. 数字で見るタケヤデンキ

#### デザイン要素
```
┌──────────────────────────────────────┐
│                                      │
│     数字で見るタケヤデンキ            │
│                                      │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ │
│  │  70  │ │  30  │ │  4   │ │4,000 │ │
│  │ 周年 │ │ 名   │ │店舗  │ │ 名   │ │
│  │      │ │社員数│ │      │ │来場者│ │
│  └─────┘ └─────┘ └─────┘ └─────┘ │
│                                      │
└──────────────────────────────────────┘
```

#### 実装ポイント
- 4カラムグリッド
- カウントアップアニメーション
- スクロールでトリガー
- 大きな数字とラベル

#### カウントアップ実装例
```typescript
import { useInView } from 'framer-motion';
import { useEffect, useState } from 'react';

function CountUp({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;
      
      if (progress < 1) {
        setCount(Math.floor(end * progress));
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <Typography variant="h2" ref={ref}>{count}</Typography>;
}
```

---

### 6. 募集職種

#### デザイン要素
```
┌──────────────────────────────────────┐
│                                      │
│          募集職種                    │
│                                      │
│  ┌────────────┐  ┌────────────┐    │
│  │ 正社員     │  │ パート     │    │
│  │            │  │ アルバイト │    │
│  │ 営業・販売 │  │            │    │
│  │ 配送・工事 │  │ 接客・販売 │    │
│  │            │  │ 配送補助   │    │
│  │ [詳細へ]  │  │ [詳細へ]  │    │
│  └────────────┘  └────────────┘    │
│                                      │
└──────────────────────────────────────┘
```

#### 実装ポイント
- 2カラムカード
- ホバーで色変化
- アイコン + タイトル + 説明
- 詳細ページへのリンク

---

### 7. 応募フロー

#### デザイン要素
```
┌──────────────────────────────────────┐
│                                      │
│          応募の流れ                  │
│                                      │
│    1          2          3          │
│  応募     →  面接     →  内定       │
│  [説明]      [説明]      [説明]     │
│                                      │
└──────────────────────────────────────┘
```

#### 実装ポイント
- ステッパー形式
- 矢印で流れを表現
- 各ステップの説明
- シンプルなアイコン

---

### 8. CTA（最終アクション）

#### デザイン要素
```
┌──────────────────────────────────────┐
│                                      │
│     一緒に働きませんか？              │
│                                      │
│     [応募フォームへ]  [お問い合わせ] │
│                                      │
│     または お電話で                  │
│     📞 087-843-7768                  │
│                                      │
└──────────────────────────────────────┘
```

#### 実装ポイント
- 大きなCTAボタン
- コントラストの高い配色
- 複数の連絡手段を提示
- 余白を大きく

---

## アニメーション詳細

### スクロールアニメーション
```typescript
// セクションごとのフェードイン
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, margin: "-100px" }}
>
  {content}
</motion.div>
```

### ホバーアニメーション
```typescript
// カードのホバー
sx={{
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: (theme) => theme.shadows[12],
  }
}}
```

### パララックス効果
```typescript
// 背景画像のパララックス
const { scrollY } = useScroll();
const y = useTransform(scrollY, [0, 500], [0, 150]);

<motion.div style={{ y }}>
  <BackgroundImage />
</motion.div>
```

---

## ファイル構成

```
src/
├─ app/
│  └─ recruit/
│     ├─ page.tsx                    # メインの採用ページ
│     ├─ fulltime/page.tsx           # 正社員詳細
│     └─ parttime/page.tsx           # パート詳細
│
├─ components/
│  └─ recruit/
│     ├─ HeroSection.tsx             # ヒーロー
│     ├─ MessageSection.tsx          # 代表メッセージ
│     ├─ ValuesSection.tsx           # 3つの魅力
│     ├─ InterviewSection.tsx        # 社員インタビュー
│     ├─ StatsSection.tsx            # 数字で見る
│     ├─ PositionsSection.tsx        # 募集職種
│     ├─ FlowSection.tsx             # 応募フロー
│     └─ CTASection.tsx              # CTA
│
└─ data/
   ├─ recruit_message.json
   ├─ recruit_fulltime.json
   └─ recruit_parttime.json
```

---

## 実装の優先順位

### フェーズ1: 基本構造（1-2日）
1. ヒーローセクション
2. 代表メッセージセクション
3. 基本的なレイアウト

### フェーズ2: コンテンツセクション（2-3日）
4. 3つの魅力セクション
5. 募集職種セクション
6. CTAセクション

### フェーズ3: インタラクティブ要素（2-3日）
7. 社員インタビュースライダー
8. 数字のカウントアップ
9. 応募フローステッパー

### フェーズ4: アニメーション＆最適化（1-2日）
10. スクロールアニメーション
11. レスポンシブ調整
12. パフォーマンス最適化

---

## 次のステップ

このメルカリ風デザインでタケヤ電機の採用ページを作成しますか？

**選択肢:**
1. まずヒーローセクションから作成を開始
2. 全体のレイアウト・テーマ設定から開始
3. 特定のセクションから作成したい（どれ？）
4. デザインをもう少し調整したい

どれから始めましょうか？
