'use client';

import { Container, Typography, Box, Grid, Card, CardMedia, CardContent, Button } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SlideIn from '@/components/animations/SlideIn';
import FadeIn from '@/components/animations/FadeIn';

export default function StoresSection() {
  const data = {
    title: '店舗情報',
    subtitle: '香川県内4店舗でお待ちしております',
    cta_text: 'すべての店舗を見る',
    cta_link: '/stores',
    featured_stores: [
      {
        id: 'yashima',
        name: '屋島店',
        address: '香川県高松市春日町',
        tel: '087-843-7744',
        image: '/image/stores/yashima/shop.jpg',
        link: '/stores/yashima',
      },
      {
        id: 'ougimachi',
        name: '高松扇町店',
        address: '香川県高松市扇町',
        tel: '087-851-3161',
        image: '/image/stores/ougimachi/shop.jpg',
        link: '/stores/ougimachi',
      },
      {
        id: 'shido',
        name: 'さぬき志度店',
        address: '香川県さぬき市志度',
        tel: '087-894-6688',
        image: '/image/stores/shido/shop.jpg',
        link: '/stores/shido',
      },
      {
        id: 'miki',
        name: 'さぬき三木店',
        address: '香川県木田郡三木町',
        tel: '087-898-3933',
        image: '/image/stores/miki/shop.jpg',
        link: '/stores/miki',
      },
    ],
  };
  return (
    <Box
      component="section"
      aria-label="店舗情報"
      sx={{
        py: { xs: 6, md: 10 },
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

        <Grid 
          container 
          spacing={{ xs: 3, md: 4 }}
          sx={{
            justifyContent: 'center',
          }}
        >
          {data.featured_stores.map((store, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={store.id}>
              <SlideIn direction="up" delay={index * 0.1} distance={50}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  <Box
                    component={Link}
                    href={store.link}
                    sx={{
                      position: 'relative',
                      width: '100%',
                      height: { xs: 180, md: 200 },
                      overflow: 'hidden',
                      textDecoration: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <Image
                      src={store.image}
                      alt={store.name}
                      fill
                      style={{
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease',
                      }}
                      sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 25vw"
                    />
                  </Box>
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      p: { xs: 2, md: 2.5 },
                    }}
                  >
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{
                        mb: 1.5,
                        fontWeight: 600,
                        color: 'text.primary',
                      }}
                    >
                      {store.name}
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                        <LocationOnIcon
                          sx={{
                            fontSize: '1.2rem',
                            color: 'text.secondary',
                            mt: 0.25,
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            fontSize: { xs: '0.875rem', md: '0.9375rem' },
                          }}
                        >
                          {store.address}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PhoneIcon
                          sx={{
                            fontSize: '1.2rem',
                            color: 'secondary.main',
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          component="a"
                          href={`tel:${store.tel}`}
                          variant="body2"
                          sx={{
                            color: 'secondary.main',
                            textDecoration: 'none',
                            fontWeight: 500,
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {store.tel}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </SlideIn>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: { xs: 4, md: 6 } }}>
          <FadeIn delay={0.5}>
            <Button
              component={Link}
              href={data.cta_link}
              variant="contained"
              size="large"
              sx={{
                backgroundColor: 'primary.main',
                color: 'white',
                px: { xs: 4, md: 6 },
                py: { xs: 1.5, md: 2 },
                fontSize: { xs: '1rem', md: '1.125rem' },
                '&:hover': {
                  backgroundColor: 'primary.dark',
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

