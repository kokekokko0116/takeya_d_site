# 店舗ページ デザイン指示書
## URL: /stores (一覧), /stores/{store-id} (詳細)

---

## デザインコンセプト
**親しみやすさと信頼感を両立した店舗紹介**

- 各店舗の個性を伝える大きな写真
- スタッフの顔が見えるプロフィール
- アクセス情報を分かりやすく

---

## 店舗一覧ページ (/stores)

### ページ構成

```
┌─────────────────────────────────────┐
│ ヒーローセクション                   │
│  - 「4店舗でお待ちしております」    │
│  - 背景: 店舗外観の写真             │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 店舗カードグリッド (2x2)             │
│  - 各店舗の写真                     │
│  - 店舗名、住所、電話               │
│  - 営業時間、定休日                 │
│  - 詳細ページへのリンク             │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 技術サービス部                       │
│  - 別セクションで紹介               │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ アクセスマップ                       │
│  - 香川県の地図                     │
│  - 各店舗の位置をピン表示           │
└─────────────────────────────────────┘
```

### 店舗カードデザイン

```
┌──────────────────────┐
│ [店舗外観写真]        │
│                      │
│ 屋島店               │
│ TEL: 087-843-7744    │
│                      │
│ 📍 香川県高松市...    │
│ 🕐 10:00〜19:00      │
│ 🚫 水曜定休          │
│                      │
│ [詳細を見る →]      │
└──────────────────────┘
```

#### スタイル
```typescript
<Card
  sx={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.3s',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: 8,
    }
  }}
>
  <CardMedia
    component="img"
    height="200"
    image={store.image}
    alt={store.name}
  />
  <CardContent>
    <Typography variant="h5">{store.name}</Typography>
    <Typography variant="body2">TEL: {store.tel}</Typography>
    {/* ... */}
  </CardContent>
</Card>
```

---

## 店舗詳細ページ (/stores/yashima 等)

### ページ構成

```
┌─────────────────────────────────────┐
│ 店舗ヒーロー                         │
│  - 大きな店舗写真                   │
│  - 店舗名                           │
│  - 基本情報                         │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ 店舗情報セクション                   │
│  - 住所、電話、営業時間             │
│  - アクセスマップ (Google Maps)      │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ スタッフ紹介                         │
│  - カード形式                       │
│  - 写真 + 名前 + メッセージ         │
│  - スライダーまたはグリッド表示     │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ CTA (お問い合わせ)                   │
└─────────────────────────────────────┘
```

### スタッフカードデザイン

```
┌────────────────────────┐
│ [スタッフ写真]          │
│                        │
│ 佐々木 博章            │
│ 入社: 2004/05/21       │
│                        │
│ 総合家電アドバイザー    │
│ 電気工事士（第2種）     │
│                        │
│ 「未経験から家電業界に  │
│  飛び込み早十数年...」  │
│                        │
└────────────────────────┘
```

#### メルカリ風アレンジ
- 大きな写真（カードの50%以上）
- 名前と役職を明確に
- メッセージは引用符デザイン

```typescript
<Card
  sx={{
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' },
    mb: 3,
  }}
>
  <CardMedia
    component="img"
    sx={{ width: { xs: '100%', md: '40%' } }}
    image={staff.photo}
    alt={staff.name}
  />
  <CardContent sx={{ flex: 1 }}>
    <Typography variant="h5">{staff.name}</Typography>
    <Typography variant="caption">
      入社: {staff.joined_date}
    </Typography>
    <Box sx={{ my: 2 }}>
      {staff.certifications.map(cert => (
        <Chip label={cert} size="small" sx={{ mr: 1, mb: 1 }} />
      ))}
    </Box>
    <Typography
      variant="body1"
      sx={{
        fontStyle: 'italic',
        borderLeft: '4px solid',
        borderColor: 'primary.main',
        pl: 2,
      }}
    >
      {staff.message}
    </Typography>
  </CardContent>
</Card>
```

---

## アニメーション

### カードの順次表示
```typescript
{stores.map((store, index) => (
  <motion.div
    key={store.id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    viewport={{ once: true }}
  >
    <StoreCard data={store} />
  </motion.div>
))}
```

---

## データ構造

### 使用JSONファイル
- **一覧**: `store_index.json`
- **詳細**:
  - `yashima_store.json`
  - `ougimachi_store.json`
  - `shido_store.json`
  - `miki_store.json`
  - `tech_service.json`

---

## 実装コンポーネント

```
src/components/stores/
├─ StoreCard.tsx             # 店舗カード
├─ StoreHero.tsx             # 店舗詳細ヒーロー
├─ StoreInfo.tsx             # 基本情報
├─ StoreMap.tsx              # アクセスマップ
├─ StaffProfile.tsx          # スタッフプロフィール
└─ StaffGrid.tsx             # スタッフ一覧
```

---

## Google Maps連携

```typescript
import { GoogleMap, Marker } from '@react-google-maps/api';

<GoogleMap
  center={{ lat: 34.3471, lng: 134.0464 }} // 屋島店の座標
  zoom={15}
  mapContainerStyle={{ width: '100%', height: '400px' }}
>
  <Marker position={{ lat: 34.3471, lng: 134.0464 }} />
</GoogleMap>
```
