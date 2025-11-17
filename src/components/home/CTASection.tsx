'use client';

import { Container, Typography, Box, Button, Grid } from '@mui/material';
import Link from 'next/link';
import PhoneIcon from '@mui/icons-material/Phone';
import FadeIn from '@/components/animations/FadeIn';

export default function CTASection() {
  const data = {
    title: 'お気軽にお問い合わせください',
    description: '商品のご相談から修理まで、どんなことでもお気軽にご連絡ください。',
    primary_cta: {
      text: 'お問い合わせ',
      link: '/contact',
    },
    secondary_cta: {
      text: '店舗を探す',
      link: '/stores',
    },
    phone: {
      label: 'お電話でのお問い合わせ',
      number: '087-843-7744',
      note: '屋島店（営業時間: 10:00〜19:00 / 定休日: 水曜日）',
    },
  };
  return (
    <Box
      component="section"
      aria-label="お問い合わせ"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: 'primary.main',
        color: 'white',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 8 }}>
            <FadeIn delay={0.1}>
              <Typography
                variant="h2"
                component="h2"
                sx={{
                  fontSize: { xs: '1.75rem', md: '2.5rem' },
                  fontWeight: 700,
                  mb: { xs: 2, md: 3 },
                  color: 'white',
                }}
              >
                {data.title}
              </Typography>
            </FadeIn>

            <FadeIn delay={0.2} direction="up">
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.125rem' },
                  mb: { xs: 3, md: 4 },
                  color: 'rgba(255, 255, 255, 0.9)',
                  lineHeight: 1.8,
                }}
              >
                {data.description}
              </Typography>
            </FadeIn>

            <FadeIn delay={0.3}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 2,
                  mb: { xs: 4, md: 0 },
                }}
              >
                <Button
                  component={Link}
                  href={data.primary_cta.link}
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: '#F3981E',
                    color: '#FFFFFF',
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    fontWeight: 600,
                    px: { xs: 4, md: 6 },
                    py: { xs: 1.5, md: 2 },
                    borderRadius: '50px',
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: '#E08710',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {data.primary_cta.text}
                </Button>
                <Button
                  component={Link}
                  href={data.secondary_cta.link}
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    fontWeight: 600,
                    px: { xs: 4, md: 6 },
                    py: { xs: 1.5, md: 2 },
                    borderRadius: '50px',
                    textTransform: 'none',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {data.secondary_cta.text}
                </Button>
              </Box>
            </FadeIn>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <FadeIn delay={0.4}>
              <Box
                sx={{
                  textAlign: { xs: 'left', md: 'center' },
                  p: { xs: 3, md: 4 },
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: 2,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: { xs: 'flex-start', md: 'center' },
                    gap: 1,
                    mb: 2,
                  }}
                >
                  <PhoneIcon sx={{ fontSize: '1.5rem' }} />
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: { xs: '1rem', md: '1.125rem' },
                      fontWeight: 600,
                    }}
                  >
                    {data.phone.label}
                  </Typography>
                </Box>
                <Typography
                  component="a"
                  href={`tel:${data.phone.number}`}
                  variant="h4"
                  sx={{
                    display: 'block',
                    fontSize: { xs: '1.5rem', md: '2rem' },
                    fontWeight: 700,
                    color: 'white',
                    textDecoration: 'none',
                    mb: 1,
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  {data.phone.number}
                </Typography>
                {data.phone.note && (
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: { xs: '0.875rem', md: '0.9375rem' },
                      color: 'rgba(255, 255, 255, 0.8)',
                    }}
                  >
                    {data.phone.note}
                  </Typography>
                )}
              </Box>
            </FadeIn>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

