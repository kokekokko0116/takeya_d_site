'use client';

import { Container, Typography, Box, Grid, Card, CardContent, Button } from '@mui/material';
import Link from 'next/link';
import WorkIcon from '@mui/icons-material/Work';
import PeopleIcon from '@mui/icons-material/People';
import SlideIn from '@/components/animations/SlideIn';
import FadeIn from '@/components/animations/FadeIn';

interface Position {
  title: string;
  description: string;
  link: string;
  icon: React.ReactNode;
}

interface PositionsSectionProps {
  positions: Position[];
}

export default function PositionsSection({ positions }: PositionsSectionProps) {
  return (
    <Box
      component="section"
      aria-label="募集職種"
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
            募集職種
          </Typography>
        </FadeIn>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {positions.map((position, index) => (
            <Grid item xs={12} md={6} key={index}>
              <SlideIn direction="up" delay={index * 0.1} distance={50}>
                <Card
                  component={Link}
                  href={position.link}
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
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      p: { xs: 3, md: 4 },
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <Box
                      sx={{
                        color: 'primary.main',
                        mb: 2,
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      {position.icon}
                    </Box>
                    <Typography
                      variant="h4"
                      component="h3"
                      sx={{
                        fontSize: { xs: '1.5rem', md: '2rem' },
                        fontWeight: 700,
                        mb: 2,
                        textAlign: 'center',
                        color: 'text.primary',
                      }}
                    >
                      {position.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: { xs: '1rem', md: '1.125rem' },
                        lineHeight: 1.8,
                        color: 'text.secondary',
                        mb: 3,
                        flexGrow: 1,
                      }}
                    >
                      {position.description}
                    </Typography>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        backgroundColor: 'primary.main',
                        color: 'white',
                        py: 1.5,
                        fontSize: { xs: '1rem', md: '1.125rem' },
                        fontWeight: 600,
                        '&:hover': {
                          backgroundColor: 'primary.dark',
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

