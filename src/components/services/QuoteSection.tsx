'use client';

import { Container, Typography, Box } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';

interface QuoteSectionProps {
  heading: string;
  subheading?: string;
  content?: string;
  closing?: string;
  backgroundColor?: string;
}

export default function QuoteSection({
  heading,
  subheading,
  content,
  closing,
  backgroundColor = '#F8F9FA',
}: QuoteSectionProps) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            position: 'relative',
            py: { xs: 4, md: 8 },
            px: { xs: 2, md: 8 },
            borderLeft: { xs: '4px', md: '8px' },
            borderColor: 'primary.main',
          }}
        >
          <FadeIn delay={0.1}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontSize: { xs: '1.75rem', md: '3rem' },
                fontWeight: 700,
                fontStyle: 'italic',
                mb: 2,
                position: 'relative',
                color: 'text.primary',
                '&::before': {
                  content: '"\\201C"',
                  position: 'absolute',
                  left: { xs: -30, md: -60 },
                  top: { xs: -10, md: -30 },
                  fontSize: { xs: '4rem', md: '6rem' },
                  color: 'primary.main',
                  opacity: 0.3,
                  fontFamily: 'serif',
                },
              }}
            >
              {heading}
            </Typography>
          </FadeIn>

          {subheading && (
            <FadeIn delay={0.2} direction="up">
              <Typography
                variant="h5"
                sx={{
                  fontSize: { xs: '1rem', md: '1.5rem' },
                  fontWeight: 400,
                  mb: 3,
                  color: 'text.secondary',
                  whiteSpace: 'pre-line',
                  fontStyle: 'italic',
                }}
              >
                {subheading}
              </Typography>
            </FadeIn>
          )}

          {content && (
            <FadeIn delay={0.3} direction="up">
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.125rem' },
                  lineHeight: 1.9,
                  color: 'text.secondary',
                  whiteSpace: 'pre-line',
                  mb: closing ? 3 : 0,
                }}
              >
                {content}
              </Typography>
            </FadeIn>
          )}

          {closing && (
            <FadeIn delay={0.4} direction="up">
              <Typography
                variant="h6"
                sx={{
                  fontSize: { xs: '1rem', md: '1.25rem' },
                  fontWeight: 600,
                  color: 'text.primary',
                  fontStyle: 'italic',
                }}
              >
                {closing}
              </Typography>
            </FadeIn>
          )}
        </Box>
      </Container>
    </Box>
  );
}

