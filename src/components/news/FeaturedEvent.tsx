'use client';

import { Container, Typography, Box, Grid } from '@mui/material';
import CountUp from 'react-countup';
import FadeIn from '@/components/animations/FadeIn';

interface FeaturedEventProps {
  title: string;
  subtitle: string;
  description: string;
  stats: {
    startYear: number;
    annualVisitors: number;
    duration: number;
  };
}

export default function FeaturedEvent({
  title,
  subtitle,
  description,
  stats,
}: FeaturedEventProps) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(135deg, #1E51A2 0%, #3D7AC7 100%)',
        color: 'white',
        textAlign: 'center',
      }}
    >
      <Container maxWidth="md">
        <FadeIn delay={0.1}>
          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              mb: 2,
            }}
          >
            {title}
          </Typography>
        </FadeIn>

        <FadeIn delay={0.2} direction="up">
          <Typography
            variant="h4"
            component="h3"
            sx={{
              fontSize: { xs: '1.25rem', md: '1.75rem' },
              fontWeight: 600,
              mb: 3,
              opacity: 0.95,
            }}
          >
            {subtitle}
          </Typography>
        </FadeIn>

        <FadeIn delay={0.3} direction="up">
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1rem', md: '1.125rem' },
              lineHeight: 1.8,
              mb: 4,
              opacity: 0.9,
            }}
          >
            {description}
          </Typography>
        </FadeIn>

        {/* 統計カウントアップ */}
        <Grid container spacing={{ xs: 3, md: 4 }} sx={{ mt: 4 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <FadeIn delay={0.4} direction="up">
              <Box>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '2rem', md: '3rem' },
                    fontWeight: 700,
                    mb: 1,
                  }}
                >
                  <CountUp end={stats.startYear} duration={2} />
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  開始年
                </Typography>
              </Box>
            </FadeIn>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <FadeIn delay={0.5} direction="up">
              <Box>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '2rem', md: '3rem' },
                    fontWeight: 700,
                    mb: 1,
                  }}
                >
                  <CountUp end={stats.annualVisitors} duration={2} suffix="組" />
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  年間来場者
                </Typography>
              </Box>
            </FadeIn>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <FadeIn delay={0.6} direction="up">
              <Box>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '2rem', md: '3rem' },
                    fontWeight: 700,
                    mb: 1,
                  }}
                >
                  <CountUp end={stats.duration} duration={2} suffix="日間" />
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  開催期間
                </Typography>
              </Box>
            </FadeIn>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

