'use client';

import { Box, Typography, Container } from '@mui/material';
import Image from 'next/image';
import FadeIn from '@/components/animations/FadeIn';

interface StoreHeroProps {
  name: string;
  image: string;
  address?: string;
  tel?: string;
}

export default function StoreHero({ name, image, address, tel }: StoreHeroProps) {
  return (
    <Box
      component="section"
      aria-label="店舗ヒーロー"
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: '50vh', md: '60vh' },
        minHeight: { xs: '400px', md: '500px' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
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
          alt={name}
          fill
          priority
          quality={90}
          sizes="100vw"
          style={{
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
      </Box>

      {/* オーバーレイ */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          zIndex: 1,
        }}
      />

      {/* コンテンツ */}
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          px: { xs: 2, md: 3 },
        }}
      >
        <FadeIn delay={0.1}>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 700,
              color: '#FFFFFF',
              mb: { xs: 2, md: 3 },
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
            }}
          >
            {name}
          </Typography>
        </FadeIn>

        {(address || tel) && (
          <FadeIn delay={0.2} direction="up">
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'center',
                gap: { xs: 1, sm: 3 },
                color: '#FFFFFF',
              }}
            >
              {address && (
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.25rem' },
                    textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  {address}
                </Typography>
              )}
              {tel && (
                <Typography
                  variant="h6"
                  component="a"
                  href={`tel:${tel}`}
                  sx={{
                    fontSize: { xs: '1rem', md: '1.25rem' },
                    textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  {tel}
                </Typography>
              )}
            </Box>
          </FadeIn>
        )}
      </Container>
    </Box>
  );
}

