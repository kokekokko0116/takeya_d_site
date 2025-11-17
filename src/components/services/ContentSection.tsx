'use client';

import { Container, Typography, Box, Grid } from '@mui/material';
import Image from 'next/image';
import SlideIn from '@/components/animations/SlideIn';
import FadeIn from '@/components/animations/FadeIn';

interface ContentSectionProps {
  sectionTitle?: string;
  heading: string;
  subheading?: string;
  content: string;
  image?: string;
  imageAlt?: string;
  reverse?: boolean; // 画像とテキストの順序を逆にする
  backgroundColor?: string;
}

export default function ContentSection({
  sectionTitle,
  heading,
  subheading,
  content,
  image,
  imageAlt,
  reverse = false,
  backgroundColor = '#FFFFFF',
}: ContentSectionProps) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor,
      }}
    >
      <Container maxWidth="lg">
        {sectionTitle && (
          <FadeIn delay={0.1}>
            <Typography
              variant="overline"
              sx={{
                display: 'block',
                textAlign: 'center',
                mb: 2,
                fontSize: { xs: '0.875rem', md: '1rem' },
                fontWeight: 600,
                color: 'text.secondary',
                letterSpacing: 2,
              }}
            >
              {sectionTitle}
            </Typography>
          </FadeIn>
        )}

        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          alignItems="center"
          direction={reverse ? 'row-reverse' : 'row'}
        >
          {image && (
            <Grid item xs={12} md={6}>
              <SlideIn
                direction={reverse ? 'right' : 'left'}
                delay={0.2}
                distance={50}
              >
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    height: { xs: 300, md: 400 },
                    borderRadius: 2,
                    overflow: 'hidden',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                  }}
                >
                  <Image
                    src={image}
                    alt={imageAlt || heading}
                    fill
                    style={{
                      objectFit: 'cover',
                    }}
                    sizes="(max-width: 960px) 100vw, 50vw"
                  />
                </Box>
              </SlideIn>
            </Grid>
          )}

          <Grid item xs={12} md={image ? 6 : 12}>
            <FadeIn delay={0.3} direction="up">
              <Typography
                variant="h3"
                component="h2"
                sx={{
                  fontSize: { xs: '1.75rem', md: '2.5rem' },
                  fontWeight: 700,
                  mb: 2,
                  color: 'text.primary',
                }}
              >
                {heading}
              </Typography>

              {subheading && (
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.25rem' },
                    fontWeight: 400,
                    mb: 3,
                    color: 'text.secondary',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {subheading}
                </Typography>
              )}

              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.125rem' },
                  lineHeight: 1.9,
                  color: 'text.secondary',
                  whiteSpace: 'pre-line',
                }}
              >
                {content}
              </Typography>
            </FadeIn>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

