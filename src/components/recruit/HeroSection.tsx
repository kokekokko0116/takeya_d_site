'use client';

import { Box, Typography, Button, Container } from '@mui/material';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { KeyboardArrowDown } from '@mui/icons-material';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
}

export default function HeroSection({
  title,
  subtitle,
  ctaText = '応募する',
  ctaLink = '/recruit/fulltime',
  backgroundImage = '/images/recruit/hero.jpg',
}: HeroSectionProps) {
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <Box
      component="section"
      aria-label="採用ヒーロー"
      sx={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '600px',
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
          alt="採用情報"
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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem', lg: '5rem' },
              fontWeight: 700,
              color: '#FFFFFF',
              mb: { xs: 2, md: 3 },
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
              lineHeight: 1.2,
            }}
          >
            {title}
          </Typography>

          {subtitle && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            >
              <Typography
                variant="h2"
                component="p"
                sx={{
                  fontSize: { xs: '1.25rem', sm: '1.75rem', md: '2rem' },
                  fontWeight: 400,
                  color: '#FFFFFF',
                  mb: { xs: 4, md: 5 },
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
                }}
              >
                {subtitle}
              </Typography>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          >
            <Button
              component={Link}
              href={ctaLink}
              variant="contained"
              size="large"
              sx={{
                backgroundColor: '#F3981E',
                color: '#FFFFFF',
                fontSize: { xs: '1rem', md: '1.25rem' },
                fontWeight: 600,
                px: { xs: 5, md: 8 },
                py: { xs: 2, md: 2.5 },
                borderRadius: '50px',
                textTransform: 'none',
                boxShadow: '0 8px 30px rgba(243, 152, 30, 0.5)',
                '&:hover': {
                  backgroundColor: '#E08710',
                  boxShadow: '0 12px 40px rgba(243, 152, 30, 0.6)',
                  transform: 'translateY(-3px)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              {ctaText}
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      {/* スクロール誘導 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          cursor: 'pointer',
        }}
        onClick={scrollToNext}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            scrollToNext();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="次のセクションへスクロール"
      >
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <KeyboardArrowDown
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              color: '#FFFFFF',
              filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))',
            }}
          />
        </motion.div>
      </motion.div>
    </Box>
  );
}

