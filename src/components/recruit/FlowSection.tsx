'use client';

import { Container, Typography, Box, Grid, Stepper, Step, StepLabel, StepContent } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import InterviewIcon from '@mui/icons-material/RecordVoiceOver';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FadeIn from '@/components/animations/FadeIn';
import SlideIn from '@/components/animations/SlideIn';

interface FlowStep {
  label: string;
  description: string;
  icon: React.ReactNode;
}

interface FlowSectionProps {
  steps: FlowStep[];
}

export default function FlowSection({ steps }: FlowSectionProps) {
  return (
    <Box
      component="section"
      aria-label="応募フロー"
      sx={{
        py: { xs: 8, md: 12 },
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
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              mb: { xs: 4, md: 6 },
            }}
          >
            応募の流れ
          </Typography>
        </FadeIn>

        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          <Grid container spacing={4}>
            {steps.map((step, index) => (
              <Grid item xs={12} md={4} key={index}>
                <SlideIn direction="up" delay={index * 0.15} distance={50}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: { xs: 3, md: 4 },
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}
                  >
                    {/* ステップ番号 */}
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        mb: 2,
                      }}
                    >
                      {index + 1}
                    </Box>

                    {/* アイコン */}
                    <Box
                      sx={{
                        color: 'primary.main',
                        mb: 2,
                      }}
                    >
                      {step.icon}
                    </Box>

                    {/* タイトル */}
                    <Typography
                      variant="h5"
                      component="h3"
                      sx={{
                        fontSize: { xs: '1.25rem', md: '1.5rem' },
                        fontWeight: 700,
                        mb: 2,
                        color: 'text.primary',
                      }}
                    >
                      {step.label}
                    </Typography>

                    {/* 説明 */}
                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: { xs: '0.875rem', md: '1rem' },
                        lineHeight: 1.8,
                        color: 'text.secondary',
                      }}
                    >
                      {step.description}
                    </Typography>

                    {/* 矢印（最後以外） */}
                    {index < steps.length - 1 && (
                      <Box
                        sx={{
                          display: { xs: 'none', md: 'block' },
                          position: 'absolute',
                          right: -20,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: 'primary.main',
                          fontSize: '2rem',
                        }}
                      >
                        →
                      </Box>
                    )}
                  </Box>
                </SlideIn>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

