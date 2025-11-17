import { getPageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import VisionCard from '@/components/company/VisionCard';
import { Container, Typography, Box, Grid } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '企業理念 | タケヤ電機株式会社',
  description: '「常に親切、常に熱心、常に正直」をモットーに、5つの行動指針で日々の業務に取り組んでいます。',
};

export default async function CompanyVisionPage() {
  const data = await getPageData('company_vision.json');

  return (
    <>
      <PageHero title="企業理念" />

      {/* 会社モットー */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 12 },
          backgroundColor: '#FFFFFF',
        }}
      >
        <Container maxWidth="lg">
          {data.company_motto.map((motto: string, index: number) => (
            <FadeIn key={index} delay={0.1 + index * 0.1} direction="up">
              <Typography
                variant="h3"
                component="h2"
                align="center"
                sx={{
                  fontSize: { xs: '1.75rem', md: '2.5rem' },
                  fontWeight: 700,
                  mb: index === 0 ? 3 : 0,
                  color: 'text.primary',
                  lineHeight: 1.6,
                }}
              >
                {motto}
              </Typography>
            </FadeIn>
          ))}
        </Container>
      </Box>

      {/* 5つの行動指針 */}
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
              5つの行動指針
            </Typography>
          </FadeIn>

          <Grid container spacing={{ xs: 3, md: 4 }}>
            {data.action_principles.map((principle: any, index: number) => (
              <Grid size={{ xs: 12, md: 6 }} key={index}>
                <VisionCard
                  principle={principle.principle}
                  description={principle.description}
                  details={principle.details}
                  index={index}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
}

