'use client';

import { Box, Typography, Button, Container } from '@mui/material';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { KeyboardArrowDown } from '@mui/icons-material';

export default function HeroSection() {
  const data = {
    title: '運命の1台、届けます。',
    subtitle: '家電からリフォームまで、あなたの暮らしに寄り添う',
    catchphrase: '熱意を込めてやろう！やれば熱意が湧いてくる。',
    cta_text: 'サービスを見る',
    cta_link: '/services',
    background_image: '/image/home/hero_main.png',
  };
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <Box
      component="section"
      aria-label="ヒーロー"
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: '70vh', md: '100vh' },
        minHeight: { xs: '500px', md: '600px' },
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
          src={data.background_image}
          alt="タケヤ電機 店舗"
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
          backgroundColor: 'rgba(30, 81, 162, 0.4)', // プライマリカラー #1E51A2 の40%オーバーレイ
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
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontSize: { xs: '2rem', sm: '3rem', md: '4rem', lg: '4.5rem' },
              fontWeight: 700,
              color: '#FFFFFF',
              mb: { xs: 2, md: 3 },
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
              lineHeight: 1.2,
            }}
          >
            {data.title}
          </Typography>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
          >
            <Typography
              variant="h2"
              component="p"
              sx={{
                fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' },
                fontWeight: 400,
                color: '#FFFFFF',
                mb: { xs: 3, md: 4 },
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
              }}
            >
              {data.subtitle}
            </Typography>
          </motion.div>

          {data.catchphrase && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '0.875rem', md: '1rem' },
                  color: '#FFFFFF',
                  mb: { xs: 4, md: 5 },
                  fontStyle: 'italic',
                  textShadow: '0 2px 6px rgba(0, 0, 0, 0.3)',
                }}
              >
                {data.catchphrase}
              </Typography>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
          >
            <Button
              component={Link}
              href={data.cta_link}
              variant="contained"
              size="large"
              sx={{
                backgroundColor: '#F3981E', // サブカラー（オレンジ）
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
          </motion.div>
        </motion.div>
      </Container>

      {/* スクロール誘導 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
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
              fontSize: { xs: '2rem', md: '3rem' },
              color: '#FFFFFF',
              filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))',
            }}
          />
        </motion.div>
      </motion.div>
    </Box>
  );
}

