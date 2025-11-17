'use client';

import { Container, Typography, Box, Button } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/animations/FadeIn';

export default function RecruitSection() {
  const data = {
    title: '採用情報',
    description: '熱意を持って働ける仲間を募集しています',
    catchphrase: '楽しんで仕事をするがすべての原点',
    cta_text: '採用情報を見る',
    cta_link: '/recruit',
    background_image: '/images/recruit/team.jpg',
  };
  return (
    <Box
      component="section"
      aria-label="採用情報"
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: { xs: '400px', md: '500px' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        py: { xs: 6, md: 10 },
      }}
    >
      {/* 背景画像 */}
      {data.background_image && (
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
            src={data.background_image}
            alt="採用情報"
            fill
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
            }}
            sizes="100vw"
          />
        </Box>
      )}

      {/* オーバーレイ */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
            variant="h2"
            component="h2"
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              color: '#FFFFFF',
              mb: { xs: 2, md: 3 },
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
            }}
          >
            {data.title}
          </Typography>
        </FadeIn>

        <FadeIn delay={0.2} direction="up">
          <Typography
            variant="h5"
            component="p"
            sx={{
              fontSize: { xs: '1rem', md: '1.5rem' },
              fontWeight: 400,
              color: '#FFFFFF',
              mb: { xs: 2, md: 3 },
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
            }}
          >
            {data.description}
          </Typography>
        </FadeIn>

        {data.catchphrase && (
          <FadeIn delay={0.3} direction="up">
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '0.875rem', md: '1.125rem' },
                color: '#FFFFFF',
                mb: { xs: 4, md: 5 },
                fontStyle: 'italic',
                textShadow: '0 2px 6px rgba(0, 0, 0, 0.5)',
              }}
            >
              {data.catchphrase}
            </Typography>
          </FadeIn>
        )}

        <FadeIn delay={0.4}>
          <Button
            component={Link}
            href={data.cta_link}
            variant="contained"
            size="large"
            sx={{
              backgroundColor: '#F3981E',
              color: '#FFFFFF',
              fontSize: { xs: '1rem', md: '1.125rem' },
              fontWeight: 600,
              px: { xs: 4, md: 6 },
              py: { xs: 1.5, md: 2 },
              borderRadius: '50px',
              textTransform: 'none',
              boxShadow: '0 4px 20px rgba(243, 152, 30, 0.4)',
              '&:hover': {
                backgroundColor: '#E08710',
                boxShadow: '0 6px 25px rgba(243, 152, 30, 0.5)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {data.cta_text}
          </Button>
        </FadeIn>
      </Container>
    </Box>
  );
}

