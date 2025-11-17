'use client';

import { Box, Typography, Container } from '@mui/material';
import Image from 'next/image';
import FadeIn from '@/components/animations/FadeIn';

interface ServiceHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
}

export default function ServiceHero({
  title,
  subtitle,
  backgroundImage,
}: ServiceHeroProps) {
  return (
    <Box
      component="section"
      aria-label="サービスヒーロー"
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: '60vh', md: '80vh', lg: '100vh' },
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
          src={backgroundImage}
          alt={title}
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
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))',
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
              fontSize: { xs: '2.5rem', md: '4rem', lg: '5rem' },
              fontWeight: 700,
              color: '#FFFFFF',
              mb: { xs: 2, md: 3 },
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
              lineHeight: 1.2,
            }}
          >
            {title}
          </Typography>
        </FadeIn>

        {subtitle && (
          <FadeIn delay={0.2} direction="up">
            <Typography
              variant="h3"
              component="p"
              sx={{
                fontSize: { xs: '1.25rem', md: '2rem' },
                fontWeight: 400,
                color: '#FFFFFF',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
              }}
            >
              {subtitle}
            </Typography>
          </FadeIn>
        )}
      </Container>
    </Box>
  );
}

