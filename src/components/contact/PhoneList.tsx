'use client';

import { Container, Typography, Box, Grid, Paper, Button } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import FadeIn from '@/components/animations/FadeIn';
import SlideIn from '@/components/animations/SlideIn';

interface Store {
  name: string;
  phone_number: string;
  business_hours: string;
  regular_holiday: string;
}

interface PhoneListProps {
  title: string;
  description: string;
  stores: Store[];
}

export default function PhoneList({
  title,
  description,
  stores,
}: PhoneListProps) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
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
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 2,
            }}
          >
            {title}
          </Typography>
        </FadeIn>
        <FadeIn delay={0.2} direction="up">
          <Typography
            variant="body1"
            align="center"
            sx={{
              color: 'text.secondary',
              mb: 4,
              fontSize: { xs: '1rem', md: '1.125rem' },
            }}
          >
            {description}
          </Typography>
        </FadeIn>

        <Grid container spacing={{ xs: 2, md: 3 }}>
          {stores.map((store, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={store.name}>
              <SlideIn direction="up" delay={index * 0.1} distance={50}>
                <Paper
                  elevation={2}
                  sx={{
                    p: { xs: 2, md: 3 },
                    textAlign: 'center',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    height: '100%',
                    '&:hover': {
                      boxShadow: 6,
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      fontSize: { xs: '1rem', md: '1.125rem' },
                    }}
                  >
                    {store.name}
                  </Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    startIcon={<PhoneIcon />}
                    href={`tel:${store.phone_number.replace(/-/g, '')}`}
                    sx={{
                      my: 2,
                      py: 1.5,
                      fontSize: { xs: '0.875rem', md: '1rem' },
                      fontWeight: 600,
                    }}
                  >
                    {store.phone_number}
                  </Button>
                  <Typography
                    variant="caption"
                    sx={{
                      display: 'block',
                      color: 'text.secondary',
                      fontSize: { xs: '0.75rem', md: '0.8125rem' },
                      mb: 0.5,
                    }}
                  >
                    営業時間: {store.business_hours}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      display: 'block',
                      color: 'text.secondary',
                      fontSize: { xs: '0.75rem', md: '0.8125rem' },
                    }}
                  >
                    定休日: {store.regular_holiday}
                  </Typography>
                </Paper>
              </SlideIn>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

