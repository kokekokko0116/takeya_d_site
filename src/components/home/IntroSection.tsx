'use client';

import { Container, Typography, Box, Grid } from '@mui/material';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import FadeIn from '@/components/animations/FadeIn';

export default function IntroSection() {
  const data = {
    title: 'これがタケヤデンキ',
    description: '1949年の創業以来、地域の皆様と共に歩んできました。単に商品を売るのではなく、お客様一人ひとりに最適な「運命の1台」をお届けすることが私たちの使命です。',
    stats: [
      {
        number: 70,
        unit: '周年',
        label: '創業からの年数',
      },
      {
        number: 4,
        unit: '店舗',
        label: '香川県内の拠点',
      },
      {
        number: 4000,
        unit: '名',
        label: '年間イベント来場者',
      },
    ],
  };
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <Box
      component="section"
      aria-label="イントロダクション"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: '#FFFFFF',
      }}
    >
      <Container maxWidth="lg">
        <FadeIn delay={0.1}>
          <Typography
            variant="h2"
            component="h2"
            align="center"
            sx={{
              mb: { xs: 2, md: 3 },
              fontWeight: 700,
            }}
          >
            {data.title}
          </Typography>
        </FadeIn>

        <FadeIn delay={0.3} direction="up">
          <Typography
            variant="body1"
            align="center"
            sx={{
              mb: { xs: 4, md: 6 },
              maxWidth: 800,
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.125rem' },
              lineHeight: 1.8,
              color: 'text.secondary',
            }}
          >
            {data.description}
          </Typography>
        </FadeIn>

        <Grid 
          ref={ref}
          container 
          spacing={{ xs: 4, md: 6 }}
          sx={{
            justifyContent: 'center',
          }}
        >
          {data.stats.map((stat, index) => (
            <Grid size={{ xs: 12, sm: 4 }} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                  ease: [0.4, 0, 0.2, 1],
                }}
                style={{ width: '100%', height: '100%' }}
              >
                <Box
                  sx={{
                    width: '100%',
                    textAlign: 'center',
                    p: { xs: 2, md: 3 },
                  }}
                >
                  <Typography
                    variant="h2"
                    component="div"
                    sx={{
                      fontSize: { xs: '2.5rem', md: '3.5rem' },
                      fontWeight: 700,
                      color: 'primary.main',
                      mb: 1,
                      lineHeight: 1.2,
                    }}
                  >
                    <CountUp
                      end={stat.number}
                      duration={2.5}
                      delay={index * 0.3}
                      separator=","
                    />
                    <Typography
                      component="span"
                      sx={{
                        fontSize: { xs: '1.5rem', md: '2rem' },
                        ml: 0.5,
                      }}
                    >
                      {stat.unit}
                    </Typography>
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '0.875rem', md: '1rem' },
                      color: 'text.secondary',
                      mt: 1,
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

