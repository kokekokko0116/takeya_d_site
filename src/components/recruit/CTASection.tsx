'use client';

import { Container, Typography, Box, Button, Grid } from '@mui/material';
import Link from 'next/link';
import PhoneIcon from '@mui/icons-material/Phone';
import FadeIn from '@/components/animations/FadeIn';

interface CTASectionProps {
  title: string;
  primaryCta: {
    text: string;
    link: string;
  };
  secondaryCta?: {
    text: string;
    link: string;
  };
  phone?: {
    label: string;
    number: string;
  };
}

export default function CTASection({
  title,
  primaryCta,
  secondaryCta,
  phone,
}: CTASectionProps) {
  return (
    <Box
      component="section"
      aria-label="お問い合わせ"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#1A1A1A',
        color: 'white',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={8}>
            <FadeIn delay={0.1}>
              <Typography
                variant="h2"
                component="h2"
                sx={{
                  fontSize: { xs: '2rem', md: '3rem' },
                  fontWeight: 700,
                  mb: { xs: 3, md: 4 },
                  color: 'white',
                }}
              >
                {title}
              </Typography>
            </FadeIn>

            <FadeIn delay={0.2}>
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
                  href={primaryCta.link}
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: '#F3981E',
                    color: '#FFFFFF',
                    fontSize: { xs: '1rem', md: '1.25rem' },
                    fontWeight: 600,
                    px: { xs: 5, md: 8 },
                    py: { xs: 2, md: 2.5 },
                    borderRadius: '50px',
                    textTransform: 'none',
                    boxShadow: '0 8px 30px rgba(243, 152, 30, 0.5)',
                    '&:hover': {
                      backgroundColor: '#E08710',
                      boxShadow: '0 12px 40px rgba(243, 152, 30, 0.6)',
                      transform: 'translateY(-3px)',
                    },
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {primaryCta.text}
                </Button>
                {secondaryCta && (
                  <Button
                    component={Link}
                    href={secondaryCta.link}
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: 'white',
                      color: 'white',
                      fontSize: { xs: '1rem', md: '1.25rem' },
                      fontWeight: 600,
                      px: { xs: 5, md: 8 },
                      py: { xs: 2, md: 2.5 },
                      borderRadius: '50px',
                      textTransform: 'none',
                      '&:hover': {
                        borderColor: 'white',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      },
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    {secondaryCta.text}
                  </Button>
                )}
              </Box>
            </FadeIn>
          </Grid>

          {phone && (
            <Grid item xs={12} md={4}>
              <FadeIn delay={0.3}>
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
                      {phone.label}
                    </Typography>
                  </Box>
                  <Typography
                    component="a"
                    href={`tel:${phone.number}`}
                    variant="h4"
                    sx={{
                      display: 'block',
                      fontSize: { xs: '1.5rem', md: '2rem' },
                      fontWeight: 700,
                      color: 'white',
                      textDecoration: 'none',
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    {phone.number}
                  </Typography>
                </Box>
              </FadeIn>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}

