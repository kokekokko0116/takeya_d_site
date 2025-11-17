'use client';

import { Container, Typography, Box, Grid } from '@mui/material';
import Image from 'next/image';
import FadeIn from '@/components/animations/FadeIn';
import SlideIn from '@/components/animations/SlideIn';

interface MessageSection {
  heading: string;
  content: string;
}

interface MessageSectionProps {
  sections: MessageSection[];
  closing?: string;
  signature?: string;
  image?: string;
}

export default function MessageSection({
  sections,
  closing,
  signature,
  image = '/images/recruit/president.jpg',
}: MessageSectionProps) {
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
                  height: { xs: 400, md: 500 },
                  borderRadius: 2,
                  overflow: 'hidden',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                }}
              >
                <Image
                  src={image}
                  alt="代表取締役社長"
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
              <Box
                sx={{
                  position: 'relative',
                  pl: { xs: 0, md: 4 },
                }}
              >
                {/* 引用符の装飾 */}
                <Typography
                  sx={{
                    fontSize: { xs: '4rem', md: '6rem' },
                    lineHeight: 1,
                    color: 'primary.main',
                    opacity: 0.2,
                    position: 'absolute',
                    top: { xs: -20, md: -40 },
                    left: { xs: 0, md: -20 },
                    fontFamily: 'serif',
                  }}
                >
                  "
                </Typography>

                {sections.map((section, index) => (
                  <Box key={index} sx={{ mb: { xs: 4, md: 5 } }}>
                    <FadeIn delay={0.1 + index * 0.1} direction="up">
                      <Typography
                        variant="h4"
                        component="h3"
                        sx={{
                          fontSize: { xs: '1.5rem', md: '2rem' },
                          fontWeight: 700,
                          mb: 2,
                          color: 'text.primary',
                          lineHeight: 1.4,
                        }}
                      >
                        {section.heading}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: { xs: '1rem', md: '1.125rem' },
                          lineHeight: 1.9,
                          color: 'text.secondary',
                          whiteSpace: 'pre-line',
                        }}
                      >
                        {section.content}
                      </Typography>
                    </FadeIn>
                  </Box>
                ))}

                {closing && (
                  <FadeIn delay={0.4} direction="up">
                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: { xs: '1rem', md: '1.125rem' },
                        fontWeight: 600,
                        mt: 4,
                        mb: 2,
                        color: 'text.primary',
                      }}
                    >
                      {closing}
                    </Typography>
                  </FadeIn>
                )}

                {signature && (
                  <FadeIn delay={0.5} direction="up">
                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: { xs: '1rem', md: '1.125rem' },
                        fontWeight: 500,
                        mt: 3,
                        textAlign: 'right',
                        color: 'text.secondary',
                      }}
                    >
                      {signature}
                    </Typography>
                  </FadeIn>
                )}
              </Box>
            </FadeIn>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

