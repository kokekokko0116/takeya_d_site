'use client';

import { Container, Typography, Box, Alert, AlertTitle, Button } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FadeIn from '@/components/animations/FadeIn';
import { motion } from 'framer-motion';

interface FormSuccessProps {
  onReset: () => void;
}

export default function FormSuccess({ onReset }: FormSuccessProps) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#FFFFFF',
      }}
    >
      <Container maxWidth="md">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <FadeIn delay={0.1}>
            <Alert
              severity="success"
              icon={<CheckCircleIcon sx={{ fontSize: 40 }} />}
              sx={{
                py: 4,
                '& .MuiAlert-message': {
                  width: '100%',
                },
              }}
            >
              <AlertTitle sx={{ fontSize: '1.5rem', mb: 2 }}>
                送信完了
              </AlertTitle>
              <Typography variant="body1" sx={{ mb: 3 }}>
                お問い合わせありがとうございます。
                <br />
                担当者より2〜3営業日以内にご連絡いたします。
              </Typography>
              <Button
                variant="outlined"
                color="success"
                onClick={onReset}
                sx={{
                  mt: 2,
                  textTransform: 'none',
                }}
              >
                別のお問い合わせを送信する
              </Button>
            </Alert>
          </FadeIn>
        </motion.div>
      </Container>
    </Box>
  );
}

