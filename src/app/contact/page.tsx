import { getPageData } from '@/utils/dataLoader';
import { getPageData as getStoreIndexData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import ContactMethod from '@/components/contact/ContactMethod';
import PhoneList from '@/components/contact/PhoneList';
import ContactForm from '@/components/contact/ContactForm';
import StoreCard from '@/components/stores/StoreCard';
import { Container, Typography, Box, Grid } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'お問い合わせ | タケヤ電機株式会社',
  description: '商品のご相談、修理、リフォームなど、お気軽にお問い合わせください。電話、メール、ご来店にて承ります。',
};

export default async function ContactPage() {
  const contactData = await getPageData('contact_inquiry.json');
  const storeIndexData = await getStoreIndexData('store_index.json');
  const homepageData = await getPageData('homepage.json');

  // 店舗データをマージ
  const stores = homepageData.stores.featured_stores.map((store: any) => {
    const indexData = storeIndexData.stores.find(
      (s: any) => s.name === store.name
    );
    return {
      ...store,
      businessHours: indexData?.business_hours || 'AM10:00〜PM7:00',
      regularHoliday: indexData?.regular_holiday || '水曜日',
    };
  });

  // 電話番号リスト用のデータ
  const phoneStores = stores.map((store: any) => ({
    name: store.name,
    phone_number: store.tel,
    business_hours: store.businessHours,
    regular_holiday: store.regularHoliday,
  }));

  return (
    <>
      <PageHero title="お問い合わせ" subtitle="お気軽にご連絡ください" />

      {/* 連絡方法の選択 */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 10 },
          backgroundColor: '#FFFFFF',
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
                mb: { xs: 4, md: 6 },
              }}
            >
              連絡方法をお選びください
            </Typography>
          </FadeIn>

          <Grid container spacing={{ xs: 3, md: 4 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <ContactMethod
                icon="phone"
                title="電話でのお問い合わせ"
                description="各店舗へ直接お電話ください"
                action="電話番号を見る"
                color="primary"
                scrollToId="phone-section"
                index={0}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <ContactMethod
                icon="email"
                title="メールでのお問い合わせ"
                description="フォームからお問い合わせ"
                action="フォームへ"
                color="secondary"
                scrollToId="contact-form"
                index={1}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <ContactMethod
                icon="store"
                title="店舗へのご来店"
                description="直接お越しください"
                action="店舗を探す"
                color="success"
                href="/stores"
                index={2}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 電話での問い合わせ */}
      <Box id="phone-section">
        <PhoneList
          title="電話でのお問い合わせ"
          description="各店舗へ直接お電話ください"
          stores={phoneStores}
        />
      </Box>

      {/* メールフォーム */}
      <Box id="contact-form">
        <ContactForm />
      </Box>

      {/* 店舗へのアクセス */}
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
                mb: { xs: 4, md: 6 },
              }}
            >
              店舗へのアクセス
            </Typography>
          </FadeIn>

          <Grid container spacing={{ xs: 3, md: 4 }}>
            {stores.map((store: any, index: number) => (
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
    </>
  );
}

