'use client';

import { Card, CardMedia, CardContent, Typography, Box, Button } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import SlideIn from '@/components/animations/SlideIn';

interface StoreCardProps {
  id: string;
  name: string;
  address: string;
  tel: string;
  image: string;
  link: string;
  businessHours?: string;
  regularHoliday?: string;
}

export default function StoreCard({
  id,
  name,
  address,
  tel,
  image,
  link,
  businessHours,
  regularHoliday,
}: StoreCardProps) {
  return (
    <SlideIn direction="up" distance={50}>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          },
        }}
      >
        <Box
          component={Link}
          href={link}
          sx={{
            position: 'relative',
            width: '100%',
            height: { xs: 200, md: 250 },
            overflow: 'hidden',
            textDecoration: 'none',
            cursor: 'pointer',
          }}
        >
          <Image
            src={image}
            alt={name}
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
            display: 'flex',
            flexDirection: 'column',
            p: { xs: 2, md: 3 },
          }}
        >
          <Typography
            variant="h5"
            component="h3"
            sx={{
              fontWeight: 700,
              mb: 2,
              color: 'text.primary',
            }}
          >
            {name}
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
              <PhoneIcon
                sx={{
                  fontSize: '1.2rem',
                  color: 'secondary.main',
                  mt: 0.25,
                  flexShrink: 0,
                }}
              />
              <Typography
                component="a"
                href={`tel:${tel}`}
                variant="body1"
                sx={{
                  color: 'secondary.main',
                  textDecoration: 'none',
                  fontWeight: 500,
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                {tel}
              </Typography>
            </Box>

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
                {address}
              </Typography>
            </Box>

            {businessHours && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AccessTimeIcon
                  sx={{
                    fontSize: '1.2rem',
                    color: 'text.secondary',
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
                  {businessHours}
                </Typography>
              </Box>
            )}

            {regularHoliday && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EventBusyIcon
                  sx={{
                    fontSize: '1.2rem',
                    color: 'text.secondary',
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
                  定休日: {regularHoliday}
                </Typography>
              </Box>
            )}
          </Box>

          <Button
            component={Link}
            href={link}
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: 'primary.main',
              color: 'white',
              py: 1.5,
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
  );
}

