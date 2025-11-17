'use client';

import { Container, Typography, Box } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#F8F9FA',
      }}
    >
      <Container maxWidth="lg">
        <FadeIn delay={0.1}>
          <Typography
            variant="h1"
            component="h1"
            align="center"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 700,
              mb: 2,
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography
              variant="h5"
              component="p"
              align="center"
              sx={{
                color: 'text.secondary',
                fontSize: { xs: '1rem', md: '1.25rem' },
              }}
            >
              {subtitle}
            </Typography>
          )}
        </FadeIn>
      </Container>
    </Box>
  );
}

