import { getPageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import CoreValues from '@/components/company/CoreValues';
import StrategyCard from '@/components/company/StrategyCard';
import { Container, Typography, Box, Grid } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '経営戦略 | タケヤ電機株式会社',
  description: 'タケヤデンキで買うことの価値と、6つの戦略的取り組みをご紹介。',
};

export default async function CompanyStrategyPage() {
  const data = await getPageData('company_strategy.json');

  return (
    <>
      <PageHero title="経営戦略" />

      <CoreValues
        title={data.value_proposition}
        values={data.core_values}
      />

      {/* 6つの戦略的取り組み */}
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
              6つの戦略的取り組み
            </Typography>
          </FadeIn>

          <Grid container spacing={{ xs: 3, md: 4 }}>
            {data.strategic_initiatives.map((initiative: any, index: number) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <StrategyCard
                  initiative={initiative.initiative}
                  category={initiative.category}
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

