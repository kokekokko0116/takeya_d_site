import StoreCard from '@/components/stores/StoreCard';
import PageHero from '@/components/common/PageHero';
import FadeIn from '@/components/animations/FadeIn';
import { Container, Typography, Box, Grid } from '@mui/material';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '店舗情報 | タケヤ電機株式会社',
  description: '香川県内4店舗でお待ちしております。各店舗の情報をご確認ください。',
};

export default function StoresPage() {
  const storesData = {
    title: '店舗情報',
    subtitle: '香川県内4店舗でお待ちしております',
    stores: [
      {
        id: 'yashima',
        name: '屋島店',
        address: '香川県高松市春日町',
        tel: '087-843-7744',
        image: '/image/stores/yashima/shop.jpg',
        link: '/stores/yashima',
        businessHours: 'AM10:00〜PM7:00',
        regularHoliday: '水曜日',
      },
      {
        id: 'ougimachi',
        name: '高松扇町店',
        address: '香川県高松市扇町',
        tel: '087-851-3161',
        image: '/image/stores/ougimachi/shop.jpg',
        link: '/stores/ougimachi',
        businessHours: 'AM10:00〜PM7:00',
        regularHoliday: '水曜日',
      },
      {
        id: 'shido',
        name: 'さぬき志度店',
        address: '香川県さぬき市志度',
        tel: '087-894-6688',
        image: '/image/stores/shido/shop.jpg',
        link: '/stores/shido',
        businessHours: 'AM10:00〜PM7:00',
        regularHoliday: '水曜日',
      },
      {
        id: 'miki',
        name: 'さぬき三木店',
        address: '香川県木田郡三木町',
        tel: '087-898-3933',
        image: '/image/stores/miki/shop.jpg',
        link: '/stores/miki',
        businessHours: 'AM10:00〜PM7:00',
        regularHoliday: '水曜日',
      },
    ],
  };

  return (
    <>
      <PageHero title={storesData.title} subtitle={storesData.subtitle} />

      {/* 店舗カードグリッド */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 10 },
          backgroundColor: '#FFFFFF',
        }}
      >
        <Container maxWidth="lg">
          <Grid 
            container 
            spacing={{ xs: 3, md: 4 }}
            sx={{
              justifyContent: 'center',
            }}
          >
            {storesData.stores.map((store) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={store.id}>
                <StoreCard
                  id={store.id}
                  name={store.name}
                  address={store.address}
                  tel={store.tel}
                  image={store.image}
                  link={store.link}
                  businessHours={store.businessHours}
                  regularHoliday={store.regularHoliday}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 技術サービス部 */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 10 },
          backgroundColor: '#F8F9FA',
        }}
      >
        <Container maxWidth="lg">
          <FadeIn delay={0.1}>
            <Typography
              variant="h2"
              component="h2"
              align="center"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 700,
                mb: 4,
              }}
            >
              技術サービス部
            </Typography>
            <Typography
              variant="body1"
              align="center"
              sx={{
                maxWidth: 800,
                mx: 'auto',
                color: 'text.secondary',
                lineHeight: 1.8,
              }}
            >
              配送・工事・メンテナンスなど、お客様のご自宅に直接お伺いするサービスを提供しています。
            </Typography>
          </FadeIn>
        </Container>
      </Box>
    </>
  );
}

