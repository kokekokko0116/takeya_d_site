'use client';

import { useState } from 'react';
import { Container, Typography, Box, IconButton } from '@mui/material';
import Image from 'next/image';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import FadeIn from '@/components/animations/FadeIn';

interface Interview {
  name: string;
  position: string;
  joinYear: string;
  image: string;
  message: string;
}

interface InterviewSectionProps {
  interviews: Interview[];
}

export default function InterviewSection({ interviews }: InterviewSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % interviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + interviews.length) % interviews.length);
  };

  if (!interviews || interviews.length === 0) {
    return null;
  }

  const currentInterview = interviews[currentIndex];

  return (
    <Box
      component="section"
      aria-label="社員インタビュー"
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: { xs: '600px', md: '700px' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        py: { xs: 6, md: 8 },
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
          src={currentInterview.image}
          alt={currentInterview.name}
          fill
          priority={currentIndex === 0}
          style={{
            objectFit: 'cover',
            objectPosition: 'center',
            transition: 'opacity 0.5s ease',
          }}
          sizes="100vw"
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
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          zIndex: 1,
        }}
      />

      {/* コンテンツ */}
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 2,
          px: { xs: 2, md: 3 },
        }}
      >
        <Box
          sx={{
            maxWidth: 900,
            mx: 'auto',
            textAlign: 'center',
            color: 'white',
          }}
        >
          <FadeIn key={currentIndex} delay={0.1}>
            <Typography
              variant="h3"
              component="h3"
              sx={{
                fontSize: { xs: '1.75rem', md: '2.5rem' },
                fontWeight: 700,
                mb: 2,
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
              }}
            >
              {currentInterview.name}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: '1rem', md: '1.25rem' },
                mb: 1,
                opacity: 0.9,
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
              }}
            >
              {currentInterview.position}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '0.875rem', md: '1rem' },
                mb: 4,
                opacity: 0.8,
                textShadow: '0 2px 6px rgba(0, 0, 0, 0.5)',
              }}
            >
              {currentInterview.joinYear}年入社
            </Typography>
            <Box
              sx={{
                position: 'relative',
                p: { xs: 3, md: 4 },
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 2,
                mb: 4,
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.125rem' },
                  lineHeight: 1.9,
                  fontStyle: 'italic',
                  textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
                }}
              >
                「{currentInterview.message}」
              </Typography>
            </Box>
          </FadeIn>

          {/* ナビゲーション */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
            }}
          >
            <IconButton
              onClick={handlePrev}
              sx={{
                color: 'white',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
              aria-label="前のインタビュー"
            >
              <ArrowBackIosNewIcon />
            </IconButton>

            {/* インジケーター */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              {interviews.map((_, index) => (
                <Box
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  sx={{
                    width: currentIndex === index ? 24 : 8,
                    height: 8,
                    borderRadius: 1,
                    backgroundColor:
                      currentIndex === index
                        ? 'white'
                        : 'rgba(255, 255, 255, 0.5)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  aria-label={`インタビュー ${index + 1}`}
                />
              ))}
            </Box>

            <IconButton
              onClick={handleNext}
              sx={{
                color: 'white',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
              aria-label="次のインタビュー"
            >
              <ArrowForwardIosIcon />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

