import { getPageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import ServiceCard from '@/components/services/ServiceCard';
import RelatedServices from '@/components/services/RelatedServices';
import CTASection from '@/components/home/CTASection';
import FadeIn from '@/components/animations/FadeIn';
import { Container, Typography, Box } from '@mui/material';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '商品・サービス | タケヤ電機株式会社',
  description: 'お客様の暮らしを支える3つのサービス。運命の1台を届ける営業方針、お客様との絆を大切にする挑戦、安心の訪問サポート。',
};

export default async function ServicesPage() {
  const data = await getPageData('services_index.json');

  // CTA用のデータ
  const ctaData = {
    title: data.cta.title,
    description: data.cta.description,
    primary_cta: {
      text: data.cta.button_text,
      link: data.cta.button_link,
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
      <PageHero title={data.hero.title} subtitle={data.hero.subtitle} />

      {/* イントロダクション */}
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
                mb: 3,
              }}
            >
              {data.introduction.title}
            </Typography>
          </FadeIn>
          <FadeIn delay={0.2} direction="up">
            <Typography
              variant="body1"
              align="center"
              sx={{
                fontSize: { xs: '1rem', md: '1.125rem' },
                lineHeight: 1.9,
                color: 'text.secondary',
                maxWidth: 800,
                mx: 'auto',
              }}
            >
              {data.introduction.description}
            </Typography>
          </FadeIn>
        </Container>
      </Box>

      {/* サービス3カード */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 10 },
          backgroundColor: '#F8F9FA',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: { xs: 3, md: 4 },
            }}
          >
            {data.services.map((service: any) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                title={service.title}
                catchphrase={service.catchphrase}
                highlights={service.highlights}
                link={service.link}
                image={service.image}
              />
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA */}
      <CTASection data={ctaData} />
    </>
  );
}

