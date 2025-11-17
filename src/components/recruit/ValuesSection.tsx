'use client';

import { Container, Typography, Box, Grid, Card, CardContent } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import PsychologyIcon from '@mui/icons-material/Psychology';
import SlideIn from '@/components/animations/SlideIn';
import FadeIn from '@/components/animations/FadeIn';

interface ValuesSectionProps {
  heart: string;
  body: string;
  mind: string;
}

export default function ValuesSection({ heart, body, mind }: ValuesSectionProps) {
  const values = [
    {
      icon: <FavoriteIcon sx={{ fontSize: 60 }} />,
      title: '心',
      description: heart,
      color: '#FF6B6B',
    },
    {
      icon: <DirectionsRunIcon sx={{ fontSize: 60 }} />,
      title: '体',
      description: body,
      color: '#4ECDC4',
    },
    {
      icon: <PsychologyIcon sx={{ fontSize: 60 }} />,
      title: '頭',
      description: mind,
      color: '#45B7D1',
    },
  ];

  return (
    <Box
      component="section"
      aria-label="タケヤデンキの魅力"
      sx={{
        py: { xs: 8, md: 12 },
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
            タケヤデンキで働く魅力
          </Typography>
        </FadeIn>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {values.map((value, index) => (
            <Grid item xs={12} md={4} key={index}>
              <SlideIn direction="up" delay={index * 0.2} distance={50}>
                <Card
                  sx={{
                    height: '100%',
                    p: { xs: 3, md: 4 },
                    textAlign: 'center',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        color: value.color,
                        mb: 2,
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      {value.icon}
                    </Box>
                    <Typography
                      variant="h4"
                      component="h3"
                      sx={{
                        fontSize: { xs: '1.75rem', md: '2rem' },
                        fontWeight: 700,
                        mb: 2,
                        color: 'text.primary',
                      }}
                    >
                      {value.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: { xs: '1rem', md: '1.125rem' },
                        lineHeight: 1.8,
                        color: 'text.secondary',
                      }}
                    >
                      {value.description}
                    </Typography>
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

