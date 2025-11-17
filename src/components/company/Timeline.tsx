'use client';

import { Container, Typography, Box, Paper } from '@mui/material';
import SlideIn from '@/components/animations/SlideIn';
import FadeIn from '@/components/animations/FadeIn';

interface TimelineItem {
  year: number;
  era?: string;
  month?: number;
  event: string;
  details?: string;
  position?: string;
}

interface TimelineProps {
  title: string;
  items: TimelineItem[];
  backgroundColor?: string;
}

export default function Timeline({
  title,
  items,
  backgroundColor = '#FFFFFF',
}: TimelineProps) {
  return (
    <Box
      component="section"
      aria-label={title}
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
              mb: { xs: 4, md: 6 },
            }}
          >
            {title}
          </Typography>
        </FadeIn>

        <Box
          sx={{
            maxWidth: 1000,
            mx: 'auto',
            position: 'relative',
            mt: 6,
          }}
        >
          {/* 縦線 */}
          <Box
            sx={{
              position: 'absolute',
              left: { xs: 20, md: '50%' },
              top: 0,
              bottom: 0,
              width: 2,
              backgroundColor: 'primary.light',
              zIndex: 0,
            }}
          />

          {items.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                justifyContent: { xs: 'flex-start', md: index % 2 === 0 ? 'flex-start' : 'flex-end' },
                mb: 4,
                position: 'relative',
              }}
            >
              {/* 年号 */}
              <Box
                sx={{
                  position: 'absolute',
                  left: { xs: 20, md: '50%' },
                  transform: { md: 'translateX(-50%)' },
                  width: { xs: 60, md: 80 },
                  height: { xs: 60, md: 80 },
                  borderRadius: '50%',
                  backgroundColor: 'primary.main',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: { xs: '1rem', md: '1.25rem' },
                  zIndex: 1,
                  boxShadow: '0 4px 12px rgba(30, 81, 162, 0.3)',
                }}
              >
                {item.year}
              </Box>

              {/* コンテンツ */}
              <SlideIn
                direction={index % 2 === 0 ? 'right' : 'left'}
                delay={index * 0.1}
                distance={50}
              >
                <Paper
                  elevation={2}
                  sx={{
                    p: { xs: 2, md: 3 },
                    ml: { xs: 12, md: index % 2 === 0 ? 0 : 'auto' },
                    mr: { md: index % 2 === 0 ? 'auto' : 0 },
                    maxWidth: { md: '45%' },
                    backgroundColor: 'white',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: 4,
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  {(item.era || item.month) && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontSize: { xs: '0.75rem', md: '0.8125rem' },
                      }}
                    >
                      {item.era && `${item.era}年`}
                      {item.era && item.month && ' / '}
                      {item.month && `${item.month}月`}
                    </Typography>
                  )}
                  <Typography
                    variant="body1"
                    sx={{
                      mt: 1,
                      fontWeight: 500,
                      fontSize: { xs: '0.875rem', md: '1rem' },
                    }}
                  >
                    {item.event}
                  </Typography>
                  {item.position && (
                    <Typography
                      variant="body2"
                      sx={{
                        mt: 1,
                        color: 'primary.main',
                        fontWeight: 600,
                      }}
                    >
                      {item.position}
                    </Typography>
                  )}
                  {item.details && (
                    <Typography
                      variant="body2"
                      sx={{
                        mt: 1,
                        color: 'text.secondary',
                        fontSize: { xs: '0.875rem', md: '0.9375rem' },
                        lineHeight: 1.7,
                      }}
                    >
                      {item.details}
                    </Typography>
                  )}
                </Paper>
              </SlideIn>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

