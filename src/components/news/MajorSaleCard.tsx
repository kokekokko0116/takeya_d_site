'use client';

import { Card, CardMedia, Box, Typography } from '@mui/material';
import Image from 'next/image';
import SlideIn from '@/components/animations/SlideIn';

interface MajorSaleCardProps {
  name: string;
  period: string;
  image?: string;
  index: number;
}

export default function MajorSaleCard({
  name,
  period,
  image = '/images/events/default.jpg',
  index,
}: MajorSaleCardProps) {
  return (
    <SlideIn
      direction={index % 2 === 0 ? 'right' : 'left'}
      delay={index * 0.1}
      distance={50}
    >
      <Card
        sx={{
          overflow: 'hidden',
          position: 'relative',
          height: { xs: 250, md: 300 },
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            '& img': {
              transform: 'scale(1.1)',
            },
          },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
          }}
        >
          <Image
            src={image}
            alt={name}
            fill
            style={{
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
            }}
            sizes="(max-width: 960px) 100vw, 50vw"
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
              p: { xs: 2, md: 3 },
              color: 'white',
            }}
          >
            <Typography
              variant="h5"
              component="h3"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '1.25rem', md: '1.5rem' },
                mb: 1,
              }}
            >
              {name}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontSize: { xs: '0.875rem', md: '1rem' },
                opacity: 0.9,
              }}
            >
              {period}
            </Typography>
          </Box>
        </Box>
      </Card>
    </SlideIn>
  );
}

