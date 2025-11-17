'use client';

import { Container, Typography, Box, Grid } from '@mui/material';
import Image from 'next/image';
import SlideIn from '@/components/animations/SlideIn';
import FadeIn from '@/components/animations/FadeIn';

interface PresidentMessageProps {
  title: string;
  philosophy: string;
  message: string;
  futureVision?: string[];
  closing?: string;
  signature: string;
  image?: string;
}

export default function PresidentMessage({
  title,
  philosophy,
  message,
  futureVision,
  closing,
  signature,
  image = '/images/company/president.jpg',
}: PresidentMessageProps) {
  return (
    <Box
      component="section"
      aria-label="代表メッセージ"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#FFFFFF',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
          {/* 写真 */}
          <Grid item xs={12} md={5}>
            <SlideIn direction="right" delay={0.2}>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: 400, md: 600 },
                  borderRadius: 2,
                  overflow: 'hidden',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                }}
              >
                <Image
                  src={image}
                  alt={signature}
                  fill
                  style={{
                    objectFit: 'cover',
                  }}
                  sizes="(max-width: 960px) 100vw, 50vw"
                />
              </Box>
            </SlideIn>
          </Grid>

          {/* メッセージ */}
          <Grid item xs={12} md={7}>
            <FadeIn delay={0.1}>
              <Typography
                variant="h3"
                component="h2"
                sx={{
                  fontSize: { xs: '1.75rem', md: '2.5rem' },
                  fontWeight: 700,
                  mb: 4,
                  position: 'relative',
                  pl: { xs: 2, md: 3 },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 4,
                    backgroundColor: 'primary.main',
                  },
                }}
              >
                {title}
              </Typography>
            </FadeIn>

            <FadeIn delay={0.2} direction="up">
              <Box
                component="blockquote"
                sx={{
                  borderLeft: '4px solid',
                  borderColor: 'secondary.main',
                  pl: { xs: 2, md: 3 },
                  mb: 3,
                  fontStyle: 'italic',
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: '1.125rem', md: '1.25rem' },
                    lineHeight: 1.8,
                    color: 'text.primary',
                    fontWeight: 500,
                  }}
                >
                  {philosophy}
                </Typography>
              </Box>
            </FadeIn>

            <FadeIn delay={0.3} direction="up">
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.125rem' },
                  lineHeight: 1.9,
                  color: 'text.secondary',
                  mb: futureVision ? 3 : 0,
                  whiteSpace: 'pre-line',
                }}
              >
                {message}
              </Typography>
            </FadeIn>

            {futureVision && futureVision.length > 0 && (
              <FadeIn delay={0.4} direction="up">
                <Box
                  component="ul"
                  sx={{
                    listStyle: 'none',
                    p: 0,
                    m: 0,
                    mb: closing ? 3 : 0,
                  }}
                >
                  {futureVision.map((item, index) => (
                    <Box
                      component="li"
                      key={index}
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        mb: 1.5,
                        '&::before': {
                          content: '"✓"',
                          color: 'primary.main',
                          fontWeight: 700,
                          mr: 2,
                          fontSize: '1.25rem',
                        },
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: { xs: '1rem', md: '1.125rem' },
                          lineHeight: 1.8,
                          color: 'text.secondary',
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </FadeIn>
            )}

            {closing && (
              <FadeIn delay={0.5} direction="up">
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    fontWeight: 600,
                    mb: 4,
                    color: 'text.primary',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {closing}
                </Typography>
              </FadeIn>
            )}

            <FadeIn delay={0.6} direction="up">
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 600,
                  textAlign: 'right',
                  fontSize: { xs: '1rem', md: '1.125rem' },
                  color: 'text.secondary',
                }}
              >
                {signature}
              </Typography>
            </FadeIn>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

