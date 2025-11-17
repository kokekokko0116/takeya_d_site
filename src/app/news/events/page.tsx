import { getPageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import ContentSection from '@/components/services/ContentSection';
import EventCalendar from '@/components/news/EventCalendar';
import MajorSaleCard from '@/components/news/MajorSaleCard';
import FeaturedEvent from '@/components/news/FeaturedEvent';
import { Container, Typography, Box, Grid } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '年間イベント・セール情報 | タケヤ電機株式会社',
  description: '年4回の大型セール、お得意様特別ご招待会など、年間イベントカレンダーをご紹介。',
};

export default async function EventsPage() {
  const data = await getPageData('events_sales.json');

  // お得意様特別ご招待会の情報を取得
  const featuredEvent = data.annual_events
    .flatMap((month: any) => month.events)
    .find((event: any) => event.event_name?.includes('お得意様特別ご招待会'));

  return (
    <>
      <PageHero title="年間イベント・セール" />

      {/* 概要説明 */}
      <ContentSection
        heading="年4回の大型セール"
        content={data.description}
        backgroundColor="#FFFFFF"
      />

      {/* 年間カレンダー */}
      <EventCalendar
        title="年間イベントカレンダー"
        months={data.annual_events}
      />

      {/* 主要セール */}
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
              主要セール
            </Typography>
          </FadeIn>

          <Grid container spacing={{ xs: 3, md: 4 }} sx={{ mt: 4 }}>
            {data.major_sales.map((sale: any, index: number) => (
              <Grid size={{ xs: 12, md: 6 }} key={index}>
                <MajorSaleCard
                  name={sale.name}
                  period={sale.period}
                  image={`/images/events/${sale.name.replace(/\s+/g, '-').toLowerCase()}.jpg`}
                  index={index}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* お得意様特別ご招待会 */}
      {featuredEvent && (
        <FeaturedEvent
          title="お得意様特別ご招待会"
          subtitle="毎年約1,000組のお客様にご来場"
          description={featuredEvent.description || ''}
          stats={{
            startYear: 1998,
            annualVisitors: 1000,
            duration: 2,
          }}
        />
      )}
    </>
  );
}

