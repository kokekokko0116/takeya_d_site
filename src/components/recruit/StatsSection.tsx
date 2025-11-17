'use client';

import { Container, Typography, Box, Grid } from '@mui/material';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import CountUp from 'react-countup';
import FadeIn from '@/components/animations/FadeIn';
import ScrollReveal from '@/components/animations/ScrollReveal';

interface Stat {
  number: number;
  unit: string;
  label: string;
}

interface StatsSectionProps {
  stats: Stat[];
}

export default function StatsSection({ stats }: StatsSectionProps) {
  return (
    <Box
      component="section"
      aria-label="数字で見るタケヤデンキ"
      sx={{
        py: { xs: 8, md: 12 },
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
            数字で見るタケヤデンキ
          </Typography>
        </FadeIn>

        <Grid container spacing={{ xs: 4, md: 6 }}>
          <ScrollReveal stagger={0.15}>
            {stats.map((stat, index) => (
              <Grid size={{ xs: 6, sm: 3 }} key={index}>
                <Box
                  sx={{
                    width: '100%',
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
                      color: 'primary.main',
                      mb: 1,
                      lineHeight: 1.2,
                    }}
                  >
                    <CountUp
                      end={stat.number}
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

