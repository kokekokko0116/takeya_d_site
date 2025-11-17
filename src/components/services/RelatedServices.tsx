'use client';

import { Container, Typography, Box, Grid, Card, CardMedia, CardContent, Button } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import SlideIn from '@/components/animations/SlideIn';
import FadeIn from '@/components/animations/FadeIn';

interface RelatedService {
  id: string;
  title: string;
  description: string;
  link: string;
  image: string;
}

interface RelatedServicesProps {
  title?: string;
  services: RelatedService[];
}

export default function RelatedServices({
  title = '他のサービス',
  services,
}: RelatedServicesProps) {
  return (
    <Box
      component="section"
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
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              mb: { xs: 4, md: 6 },
            }}
          >
            {title}
          </Typography>
        </FadeIn>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} key={service.id}>
              <SlideIn direction="up" delay={index * 0.1} distance={50}>
                <Card
                  component={Link}
                  href={service.link}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    textDecoration: 'none',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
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
                      src={service.image}
                      alt={service.title}
                      fill
                      style={{
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease',
                      }}
                      sizes="(max-width: 600px) 100vw, 50vw"
                    />
                  </Box>
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      p: { xs: 2, md: 3 },
                    }}
                  >
                    <Typography
                      variant="h5"
                      component="h3"
                      sx={{
                        fontWeight: 700,
                        mb: 1,
                        color: 'text.primary',
                      }}
                    >
                      {service.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        mb: 2,
                      }}
                    >
                      {service.description}
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{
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

