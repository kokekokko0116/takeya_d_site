'use client';

import { Container, Typography, Box, Grid } from '@mui/material';
import SlideIn from '@/components/animations/SlideIn';
import FadeIn from '@/components/animations/FadeIn';

interface CoreValue {
  title: string;
  description: string;
}

interface CoreValuesProps {
  title: string;
  values: CoreValue[];
}

export default function CoreValues({ title, values }: CoreValuesProps) {
  const gradients = [
    ['#FF6B6B', '#FF8E8E'],
    ['#F3981E', '#FFB84D'],
    ['#1E51A2', '#3D7AC7'],
  ];

  return (
    <Box
      component="section"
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
            {title}
          </Typography>
        </FadeIn>

        <Grid container spacing={{ xs: 3, md: 6 }}>
          {values.map((value, index) => (
            <Grid item xs={12} md={4} key={index}>
              <SlideIn
                direction="up"
                delay={index * 0.2}
                distance={50}
              >
                <Box
                  sx={{
                    textAlign: 'center',
                    p: { xs: 4, md: 5 },
                    height: '100%',
                    background: `linear-gradient(135deg, ${gradients[index][0]} 0%, ${gradients[index][1]} 100%)`,
                    borderRadius: 3,
                    color: 'white',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 16px 32px rgba(0,0,0,0.2)',
                    },
                  }}
                >
                  <Typography
                    variant="h4"
                    component="h3"
                    sx={{
                      fontSize: { xs: '1.5rem', md: '2rem' },
                      fontWeight: 700,
                      mb: 3,
                      lineHeight: 1.3,
                    }}
                  >
                    {value.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '1rem', md: '1.125rem' },
                      lineHeight: 1.8,
                      opacity: 0.95,
                    }}
                  >
                    {value.description}
                  </Typography>
                </Box>
              </SlideIn>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

