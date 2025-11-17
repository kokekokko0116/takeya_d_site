'use client';

import { Container, Typography, Box, Card, CardContent, Button } from '@mui/material';
import Link from 'next/link';
import FadeIn from '@/components/animations/FadeIn';

export default function NewsSection() {
  const data = {
    title: 'お知らせ・イベント',
    subtitle: '最新情報をお届けします',
    cta_text: 'すべてのお知らせを見る',
    cta_link: '/news',
    recent_news: [
      {
        date: '2019-07-01',
        category: 'お知らせ',
        title: '当社は創業70周年を迎えました',
        link: '/news/70th-anniversary',
      },
    ],
  };
  return (
    <Box
      component="section"
      aria-label="ニュース・イベント"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: '#F8F9FA',
      }}
    >
      <Container maxWidth="lg">
        <FadeIn delay={0.1}>
          <Typography
            variant="h2"
            component="h2"
            align="center"
            sx={{
              mb: 1,
              fontWeight: 700,
            }}
          >
            {data.title}
          </Typography>
        </FadeIn>

        <FadeIn delay={0.2} direction="up">
          <Typography
            variant="h6"
            component="p"
            align="center"
            sx={{
              mb: { xs: 4, md: 6 },
              color: 'text.secondary',
            }}
          >
            {data.subtitle}
          </Typography>
        </FadeIn>

        <Box
          sx={{
            maxWidth: 800,
            mx: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {data.recent_news.map((news, index) => (
            <FadeIn key={index} delay={0.1 * index} direction="up">
              <Card
                component={Link}
                href={news.link}
                sx={{
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  textDecoration: 'none',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      gap: { xs: 1, sm: 2 },
                      alignItems: { sm: 'center' },
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        fontSize: { xs: '0.875rem', md: '0.9375rem' },
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {news.date.replace(/-/g, '.')}
                    </Typography>
                    <Box
                      component="span"
                      sx={{
                        display: { xs: 'none', sm: 'block' },
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        backgroundColor: 'text.secondary',
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'primary.main',
                        fontWeight: 500,
                        fontSize: { xs: '0.875rem', md: '0.9375rem' },
                      }}
                    >
                      {news.category}
                    </Typography>
                  </Box>
                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                      mt: 1,
                      fontWeight: 600,
                      color: 'text.primary',
                      fontSize: { xs: '1rem', md: '1.125rem' },
                    }}
                  >
                    {news.title}
                  </Typography>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </Box>

        <Box sx={{ textAlign: 'center', mt: { xs: 4, md: 6 } }}>
          <FadeIn delay={0.4}>
            <Button
              component={Link}
              href={data.cta_link}
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'primary.main',
                color: 'primary.main',
                px: { xs: 4, md: 6 },
                py: { xs: 1.5, md: 2 },
                fontSize: { xs: '1rem', md: '1.125rem' },
                '&:hover': {
                  borderColor: 'primary.dark',
                  backgroundColor: 'primary.main',
                  color: 'white',
                },
              }}
            >
              {data.cta_text}
            </Button>
          </FadeIn>
        </Box>
      </Container>
    </Box>
  );
}

