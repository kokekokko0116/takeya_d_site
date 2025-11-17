'use client';

import { Box, Typography, Button } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import SlideIn from '@/components/animations/SlideIn';

interface ServiceCardProps {
  id: string;
  title: string;
  catchphrase: string;
  highlights: string[];
  link: string;
  image: string;
}

export default function ServiceCard({
  id,
  title,
  catchphrase,
  highlights,
  link,
  image,
}: ServiceCardProps) {
  return (
    <SlideIn direction="up" distance={50}>
      <Box
        component={Link}
        href={link}
        sx={{
          position: 'relative',
          height: { xs: 400, md: 500 },
          borderRadius: 2,
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'transform 0.3s ease',
          textDecoration: 'none',
          display: 'block',
          '&:hover': {
            transform: 'scale(1.02)',
          },
        }}
      >
        {/* 背景画像 */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
          }}
        >
          <Image
            src={image}
            alt={title}
            fill
            style={{
              objectFit: 'cover',
            }}
            sizes="(max-width: 960px) 100vw, 50vw"
          />
        </Box>

        {/* グラデーションオーバーレイ */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))',
            zIndex: 1,
          }}
        />

        {/* コンテンツ */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            color: 'white',
            p: { xs: 3, md: 5 },
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          }}
        >
          <Typography
            variant="h3"
            component="h3"
            sx={{
              fontSize: { xs: '1.75rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 1,
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="h5"
            component="p"
            sx={{
              fontSize: { xs: '1.125rem', md: '1.5rem' },
              fontWeight: 600,
              mb: 3,
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
            }}
          >
            {catchphrase}
          </Typography>

          <Box
            component="ul"
            sx={{
              listStyle: 'none',
              p: 0,
              m: 0,
              mb: 3,
              '& li': {
                fontSize: { xs: '0.875rem', md: '1rem' },
                mb: 1,
                position: 'relative',
                pl: 2,
                '&::before': {
                  content: '"•"',
                  position: 'absolute',
                  left: 0,
                  color: 'secondary.main',
                  fontWeight: 'bold',
                },
              },
            }}
          >
            {highlights.map((highlight, index) => (
              <li key={index}>{highlight}</li>
            ))}
          </Box>

          <Button
            variant="contained"
            sx={{
              backgroundColor: '#F3981E',
              color: '#FFFFFF',
              alignSelf: 'flex-start',
              px: { xs: 3, md: 4 },
              py: { xs: 1.5, md: 2 },
              fontSize: { xs: '1rem', md: '1.125rem' },
              fontWeight: 600,
              borderRadius: '50px',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: '#E08710',
              },
            }}
          >
            詳細を見る →
          </Button>
        </Box>
      </Box>
    </SlideIn>
  );
}

