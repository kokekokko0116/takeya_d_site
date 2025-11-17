'use client';

import { Container, Typography, Box, Grid, Card, CardMedia, CardContent, Button } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import SlideIn from '@/components/animations/SlideIn';
import FadeIn from '@/components/animations/FadeIn';

export default function ServicesSection() {
  const data = {
    title: 'サービス',
    subtitle: 'お客様の暮らしを支える3つの柱',
    items: [
      {
        id: 'about',
        title: 'これがタケヤデンキ',
        description: '運命の1台を届ける私たちの営業方針',
        icon: 'heart',
        link: '/services/about',
        image: '/images/services/about.jpg',
      },
      {
        id: 'challenge',
        title: 'タケヤデンキの挑戦',
        description: 'お客様との絆を大切にする取り組み',
        icon: 'people',
        link: '/services/challenge',
        image: '/images/services/challenge.jpg',
      },
      {
        id: 'unique',
        title: '独自サービス',
        description: '安心の訪問サポートと6つの無料サービス',
        icon: 'support',
        link: '/services/unique',
        image: '/images/services/unique.jpg',
      },
    ],
  };
  return (
    <Box
      component="section"
      aria-label="サービス紹介"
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

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {data.items.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
              <SlideIn direction="up" delay={index * 0.1} distance={50}>
                <Card
                  component={Link}
                  href={item.link}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    textDecoration: 'none',
                    '&:hover': {
                      transform: 'translateY(-12px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                      '& .service-image': {
                        transform: 'scale(1.05)',
                      },
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      width: '100%',
                      height: { xs: 200, md: 250 },
                      overflow: 'hidden',
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="service-image"
                      style={{
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease',
                      }}
                      sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
                    />
                  </Box>
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      p: { xs: 2, md: 3 },
                    }}
                  >
                    <Typography
                      variant="h5"
                      component="h3"
                      sx={{
                        mb: 1,
                        fontWeight: 600,
                        color: 'text.primary',
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        mb: 2,
                        color: 'text.secondary',
                        flexGrow: 1,
                      }}
                    >
                      {item.description}
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{
                        alignSelf: 'flex-start',
                        borderColor: 'primary.main',
                        color: 'primary.main',
                        '&:hover': {
                          borderColor: 'primary.dark',
                          backgroundColor: 'primary.main',
                          color: 'white',
                        },
                      }}
                    >
                      詳細を見る
                    </Button>
                  </CardContent>
                </Card>
              </SlideIn>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

