'use client';

import { Container, Typography, Box, Grid } from '@mui/material';
import CountUp from 'react-countup';
import FadeIn from '@/components/animations/FadeIn';
import ScrollReveal from '@/components/animations/ScrollReveal';

interface Stat {
  value: number;
  unit: string;
  label: string;
}

interface StatsDisplayProps {
  heading: string;
  content: string;
  stats: Stat[];
  backgroundColor?: string;
}

export default function StatsDisplay({
  heading,
  content,
  stats,
  backgroundColor = '#FFFFFF',
}: StatsDisplayProps) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor,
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
            {heading}
          </Typography>
        </FadeIn>

        <FadeIn delay={0.2} direction="up">
          <Typography
            variant="body1"
            align="center"
            sx={{
              fontSize: { xs: '1rem', md: '1.125rem' },
              lineHeight: 1.8,
              color: 'text.secondary',
              mb: { xs: 4, md: 6 },
              maxWidth: 800,
              mx: 'auto',
              whiteSpace: 'pre-line',
            }}
          >
            {content}
          </Typography>
        </FadeIn>

        <Grid container spacing={{ xs: 4, md: 6 }}>
          <ScrollReveal stagger={0.15}>
            {stats.map((stat, index) => (
              <Grid item xs={6} sm={3} key={index}>
                <Box
                  sx={{
                    textAlign: 'center',
                    p: { xs: 2, md: 3 },
                  }}
                >
                  <Typography
                    variant="h2"
                    component="div"
                    sx={{
                      fontSize: { xs: '2.5rem', md: '4rem' },
                      fontWeight: 700,
                      color: 'secondary.main',
                      mb: 1,
                      lineHeight: 1.2,
                    }}
                  >
                    <CountUp
                      end={stat.value}
                      duration={2.5}
                      delay={index * 0.2}
                      separator=","
                    />
                    <Typography
                      component="span"
                      sx={{
                        fontSize: { xs: '1.5rem', md: '2rem' },
                        ml: 0.5,
                      }}
                    >
                      {stat.unit}
                    </Typography>
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '0.875rem', md: '1rem' },
                      color: 'text.secondary',
                      mt: 1,
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </ScrollReveal>
        </Grid>
      </Container>
    </Box>
  );
}

