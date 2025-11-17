'use client';

import { Container, Typography, Box, Grid, Paper } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import FadeIn from '@/components/animations/FadeIn';

interface StoreInfoProps {
  name: string;
  address: string;
  tel: string;
  fax?: string;
  businessHours?: string;
  regularHoliday?: string;
}

export default function StoreInfo({
  name,
  address,
  tel,
  fax,
  businessHours,
  regularHoliday,
}: StoreInfoProps) {
  return (
    <Box
      component="section"
      aria-label="店舗情報"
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
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              mb: { xs: 4, md: 6 },
            }}
          >
            店舗情報
          </Typography>
        </FadeIn>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <FadeIn delay={0.2} direction="up">
              <Paper
                elevation={2}
                sx={{
                  p: { xs: 3, md: 4 },
                  height: '100%',
                }}
              >
                <Typography
                  variant="h5"
                  component="h3"
                  sx={{
                    fontWeight: 700,
                    mb: 3,
                    color: 'text.primary',
                  }}
                >
                  {name}
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <LocationOnIcon
                      sx={{
                        fontSize: '1.5rem',
                        color: 'primary.main',
                        mt: 0.5,
                        flexShrink: 0,
                      }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          mb: 0.5,
                          fontWeight: 600,
                        }}
                      >
                        住所
                      </Typography>
                      <Typography variant="body1">{address}</Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <PhoneIcon
                      sx={{
                        fontSize: '1.5rem',
                        color: 'secondary.main',
                        mt: 0.5,
                        flexShrink: 0,
                      }}
                    />
                    <Box>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          mb: 0.5,
                          fontWeight: 600,
                        }}
                      >
                        電話番号
                      </Typography>
                      <Typography
                        component="a"
                        href={`tel:${tel}`}
                        variant="body1"
                        sx={{
                          color: 'secondary.main',
                          textDecoration: 'none',
                          fontWeight: 500,
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        {tel}
                      </Typography>
                    </Box>
                  </Box>

                  {fax && (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <PhoneIcon
                        sx={{
                          fontSize: '1.5rem',
                          color: 'text.secondary',
                          mt: 0.5,
                          flexShrink: 0,
                        }}
                      />
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            mb: 0.5,
                            fontWeight: 600,
                          }}
                        >
                          FAX
                        </Typography>
                        <Typography variant="body1">{fax}</Typography>
                      </Box>
                    </Box>
                  )}

                  {businessHours && (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <AccessTimeIcon
                        sx={{
                          fontSize: '1.5rem',
                          color: 'primary.main',
                          mt: 0.5,
                          flexShrink: 0,
                        }}
                      />
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            mb: 0.5,
                            fontWeight: 600,
                          }}
                        >
                          営業時間
                        </Typography>
                        <Typography variant="body1">{businessHours}</Typography>
                      </Box>
                    </Box>
                  )}

                  {regularHoliday && (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <EventBusyIcon
                        sx={{
                          fontSize: '1.5rem',
                          color: 'text.secondary',
                          mt: 0.5,
                          flexShrink: 0,
                        }}
                      />
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            mb: 0.5,
                            fontWeight: 600,
                          }}
                        >
                          定休日
                        </Typography>
                        <Typography variant="body1">{regularHoliday}</Typography>
                      </Box>
                    </Box>
                  )}
                </Box>
              </Paper>
            </FadeIn>
          </Grid>

          <Grid item xs={12} md={6}>
            <FadeIn delay={0.3} direction="up">
              <Paper
                elevation={2}
                sx={{
                  p: { xs: 3, md: 4 },
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: { xs: 300, md: 400 },
                }}
              >
                <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    Google Maps連携
                  </Typography>
                  <Typography variant="body2">
                    （地図コンポーネントは後で実装）
                  </Typography>
                </Box>
              </Paper>
            </FadeIn>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

