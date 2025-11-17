'use client';

import { Container, Typography, Box, Grid, Paper } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';

interface CompanyInfoProps {
  companyName: string;
  representative: string;
  established: string;
  capital: string;
  address: string;
  tel: string;
  fax?: string;
  url?: string;
  businessActivities?: string[];
}

export default function CompanyInfo({
  companyName,
  representative,
  established,
  capital,
  address,
  tel,
  fax,
  url,
  businessActivities,
}: CompanyInfoProps) {
  return (
    <Box
      component="section"
      aria-label="会社情報"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: '#F8F9FA',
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
            会社情報
          </Typography>
        </FadeIn>

        <Grid container spacing={4}>
          {/* 基本情報 */}
          <Grid item xs={12} md={6}>
            <FadeIn delay={0.2} direction="up">
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  backgroundColor: '#FFFFFF',
                  height: '100%',
                }}
              >
                <Typography
                  variant="h5"
                  component="h3"
                  sx={{
                    fontWeight: 700,
                    mb: 3,
                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                  }}
                >
                  基本情報
                </Typography>
                <Box component="dl" sx={{ mt: 3 }}>
                  <Box sx={{ mb: 2 }}>
                    <Typography
                      component="dt"
                      variant="subtitle2"
                      sx={{
                        color: 'text.secondary',
                        mb: 0.5,
                        fontSize: { xs: '0.875rem', md: '0.9375rem' },
                      }}
                    >
                      会社名
                    </Typography>
                    <Typography component="dd" variant="body1" fontWeight={500}>
                      {companyName}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography
                      component="dt"
                      variant="subtitle2"
                      sx={{
                        color: 'text.secondary',
                        mb: 0.5,
                        fontSize: { xs: '0.875rem', md: '0.9375rem' },
                      }}
                    >
                      代表者
                    </Typography>
                    <Typography component="dd" variant="body1" fontWeight={500}>
                      {representative}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography
                      component="dt"
                      variant="subtitle2"
                      sx={{
                        color: 'text.secondary',
                        mb: 0.5,
                        fontSize: { xs: '0.875rem', md: '0.9375rem' },
                      }}
                    >
                      設立
                    </Typography>
                    <Typography component="dd" variant="body1" fontWeight={500}>
                      {established}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography
                      component="dt"
                      variant="subtitle2"
                      sx={{
                        color: 'text.secondary',
                        mb: 0.5,
                        fontSize: { xs: '0.875rem', md: '0.9375rem' },
                      }}
                    >
                      資本金
                    </Typography>
                    <Typography component="dd" variant="body1" fontWeight={500}>
                      {capital}
                    </Typography>
                  </Box>
                  {businessActivities && businessActivities.length > 0 && (
                    <Box>
                      <Typography
                        component="dt"
                        variant="subtitle2"
                        sx={{
                          color: 'text.secondary',
                          mb: 1,
                          fontSize: { xs: '0.875rem', md: '0.9375rem' },
                        }}
                      >
                        事業内容
                      </Typography>
                      <Box component="dd">
                        {businessActivities.map((activity, index) => (
                          <Typography
                            key={index}
                            variant="body2"
                            sx={{
                              mb: 0.5,
                              color: 'text.secondary',
                            }}
                          >
                            • {activity}
                          </Typography>
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              </Paper>
            </FadeIn>
          </Grid>

          {/* 所在地・連絡先 */}
          <Grid item xs={12} md={6}>
            <FadeIn delay={0.3} direction="up">
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  backgroundColor: '#FFFFFF',
                  height: '100%',
                }}
              >
                <Typography
                  variant="h5"
                  component="h3"
                  sx={{
                    fontWeight: 700,
                    mb: 3,
                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                  }}
                >
                  所在地・連絡先
                </Typography>
                <Box sx={{ mt: 3 }}>
                  <Typography
                    variant="body1"
                    sx={{
                      mb: 2,
                      lineHeight: 1.8,
                      color: 'text.secondary',
                    }}
                  >
                    {address}
                  </Typography>
                  <Typography
                    variant="body1"
                    component="a"
                    href={`tel:${tel}`}
                    sx={{
                      display: 'block',
                      mb: 1,
                      color: 'secondary.main',
                      textDecoration: 'none',
                      fontWeight: 500,
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    TEL: {tel}
                  </Typography>
                  {fax && (
                    <Typography
                      variant="body1"
                      sx={{
                        mb: 1,
                        color: 'text.secondary',
                      }}
                    >
                      FAX: {fax}
                    </Typography>
                  )}
                  {url && (
                    <Typography
                      variant="body1"
                      component="a"
                      href={`https://${url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        display: 'block',
                        color: 'primary.main',
                        textDecoration: 'none',
                        '&:hover': {
                          textDecoration: 'underline',
                        },
                      }}
                    >
                      URL: {url}
                    </Typography>
                  )}
                </Box>
              </Paper>
            </FadeIn>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

