import { getPageData } from '@/utils/dataLoader';
import { getPageData as getHomepageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import ContentSection from '@/components/services/ContentSection';
import FreeServiceCard from '@/components/services/FreeServiceCard';
import RelatedServices from '@/components/services/RelatedServices';
import CTASection from '@/components/home/CTASection';
import { Container, Typography, Box, Grid } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '独自サービス - 6つの無料サービス | タケヤ電機株式会社',
  description: '電話一本でいつもの担当者がお伺いします。パソコン相談会、訪問点検、商品貸出など、お客様の「困った」に応える無料サービス。',
};

export default async function UniqueServicePage() {
  const data = await getPageData('unique_services.json');
  const homepageData = await getHomepageData('homepage.json');

  // 関連サービス（他の2つ）
  const relatedServices = homepageData.services.items.filter(
    (item: any) => item.id !== 'unique'
  );

  // CTA用のデータ
  const ctaData = {
    title: '無料サービスについてのご相談',
    description: 'お客様の「困った」に応える無料サービスをご利用ください。お気軽にお問い合わせください。',
    primary_cta: {
      text: 'お問い合わせ',
      link: '/contact',
    },
    secondary_cta: {
      text: '店舗を探す',
      link: '/stores',
    },
    phone: {
      label: 'お電話でのお問い合わせ',
      number: '087-843-7744',
    },
  };

  return (
    <>
      <PageHero title="安心の訪問サポート" subtitle="6つの無料サービス" />

      {/* 一つの信念セクション */}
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
                mb: 2,
              }}
            >
              {data.core_belief.title}
            </Typography>
          </FadeIn>

          <FadeIn delay={0.2} direction="up">
            <Typography
              variant="h4"
              component="h3"
              align="center"
              sx={{
                fontSize: { xs: '1.5rem', md: '2rem' },
                fontWeight: 600,
                mb: 3,
                color: 'primary.main',
              }}
            >
              {data.core_belief.service_name}
            </Typography>
          </FadeIn>

          <FadeIn delay={0.3} direction="up">
            <Typography
              variant="body1"
              align="center"
              sx={{
                fontSize: { xs: '1rem', md: '1.125rem' },
                lineHeight: 1.9,
                color: 'text.secondary',
                mb: 4,
                maxWidth: 800,
                mx: 'auto',
              }}
            >
              {data.core_belief.description}
            </Typography>
          </FadeIn>

          <Box
            component="ul"
            sx={{
              listStyle: 'none',
              p: 0,
              m: 0,
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            {data.core_belief.examples.map((example: string, index: number) => (
              <FadeIn key={index} delay={0.1 * index} direction="up">
                <Box
                  component="li"
                  sx={{
                    p: 2,
                    mb: 1,
                    backgroundColor: '#F8F9FA',
                    borderRadius: 1,
                    borderLeft: '4px solid',
                    borderColor: 'primary.main',
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '1rem', md: '1.125rem' },
                      color: 'text.primary',
                    }}
                  >
                    {example}
                  </Typography>
                </Box>
              </FadeIn>
            ))}
          </Box>
        </Container>
      </Box>

      {/* 6つの無料サービス */}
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
              {data.free_services.title}
            </Typography>
          </FadeIn>

          <Grid container spacing={{ xs: 3, md: 4 }}>
            {data.free_services.services.map((service: any, index: number) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <FreeServiceCard
                  serviceName={service.service_name}
                  subtitle={service.subtitle}
                  frequency={service.frequency}
                  details={service.details}
                  fee={service.fee}
                  conditions={service.conditions}
                  examples={service.examples}
                  targetAreas={service.target_areas}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <RelatedServices services={relatedServices} />

      <CTASection data={ctaData} />
    </>
  );
}

