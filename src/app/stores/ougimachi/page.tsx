import { getPageData } from '@/utils/dataLoader';
import { getPageData as getHomepageData } from '@/utils/dataLoader';
import StoreHero from '@/components/stores/StoreHero';
import StoreInfo from '@/components/stores/StoreInfo';
import StaffProfile from '@/components/stores/StaffProfile';
import { Container, Typography, Box, Grid } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '高松扇町店 | タケヤ電機株式会社',
  description: '高松扇町店の店舗情報とスタッフ紹介をご覧いただけます。',
};

export default async function OugimachiStorePage() {
  const storeData = await getPageData('ougimachi_store.json');
  const homepageData = await getPageData('homepage.json');

  // 高松扇町店の基本情報を取得
  const storeInfo = homepageData.stores.featured_stores.find(
    (store: any) => store.id === 'ougimachi'
  );

  return (
    <>
      <StoreHero
        name={storeData.store_name}
        image={storeInfo?.image || '/image/stores/ougimachi/shop.jpg'}
        address={storeInfo?.address}
        tel={storeInfo?.tel}
      />

      <StoreInfo
        name={storeData.store_name}
        address={storeInfo?.address || ''}
        tel={storeInfo?.tel || ''}
        businessHours="AM10:00〜PM7:00"
        regularHoliday="水曜日"
      />

      {/* スタッフ紹介 */}
      <Box
        component="section"
        aria-label="スタッフ紹介"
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
              スタッフ紹介
            </Typography>
          </FadeIn>

          <Grid 
            container 
            spacing={{ xs: 3, md: 4 }}
            sx={{
              justifyContent: 'center',
            }}
          >
            {storeData.staff.map((staff: any, index: number) => (
              <Grid 
                size={{ xs: 12, sm: 6 }} 
                key={index}
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <StaffProfile
                  name={staff.name}
                  joinedDate={staff.joined_date}
                  hometown={staff.hometown}
                  hobbies={staff.hobbies}
                  certifications={staff.certifications}
                  message={staff.message}
                  image={staff.image}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
}

