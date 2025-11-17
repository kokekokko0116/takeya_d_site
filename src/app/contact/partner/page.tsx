import { getPageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import PartnerForm from '@/components/contact/PartnerForm';
import { Container, Typography, Box, Grid, Card, CardContent, Paper, List, ListItem, ListItemText } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';
import SlideIn from '@/components/animations/SlideIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '協力業者様募集 | タケヤ電機株式会社',
  description: '電気工事士、給水装置工事主任技術者、建築士など、関連資格をお持ちの協力業者様を募集しています。',
};

export default async function PartnerPage() {
  const data = await getPageData('partner_recruitment.json');

  const workFeatures = [
    {
      title: '柔軟な働き方',
      description: data.work_features.flexibility,
      icon: '🔄',
    },
    {
      title: '無理のない仕事量',
      description: data.work_features.workload,
      icon: '⚖️',
    },
    {
      title: '幅広い対応',
      description: data.work_features.scope,
      icon: '🌐',
    },
  ];

  return (
    <>
      <PageHero title="協力業者様募集" />

      {/* 募集対象・業務内容 */}
      <Box
        component="section"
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
              募集対象・業務内容
            </Typography>
          </FadeIn>

          <Grid container spacing={{ xs: 3, md: 4 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <FadeIn delay={0.2} direction="up">
                <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, height: '100%' }}>
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      fontSize: { xs: '1.25rem', md: '1.5rem' },
                    }}
                  >
                    募集対象資格
                  </Typography>
                  <List>
                    {data.target_qualifications.map((qualification: string, index: number) => (
                      <ListItem key={index} sx={{ px: 0 }}>
                        <ListItemText
                          primary={qualification}
                          primaryTypographyProps={{
                            variant: 'body2',
                            sx: { fontSize: { xs: '0.875rem', md: '0.9375rem' } },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Paper>
              </FadeIn>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FadeIn delay={0.3} direction="up">
                <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, height: '100%' }}>
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      fontSize: { xs: '1.25rem', md: '1.5rem' },
                    }}
                  >
                    業務内容
                  </Typography>
                  <List>
                    {data.work_content.map((content: string, index: number) => (
                      <ListItem key={index} sx={{ px: 0 }}>
                        <ListItemText
                          primary={content}
                          primaryTypographyProps={{
                            variant: 'body2',
                            sx: { fontSize: { xs: '0.875rem', md: '0.9375rem' } },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Paper>
              </FadeIn>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FadeIn delay={0.4} direction="up">
                <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, height: '100%' }}>
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      fontSize: { xs: '1.25rem', md: '1.5rem' },
                    }}
                  >
                    支払体系
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '1rem', md: '1.125rem' },
                      lineHeight: 1.8,
                    }}
                  >
                    {data.payment_system}
                  </Typography>
                </Paper>
              </FadeIn>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 働き方の特徴 */}
      <Box
        component="section"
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
              働き方の特徴
            </Typography>
          </FadeIn>

          <Grid container spacing={{ xs: 3, md: 4 }}>
            {workFeatures.map((feature, index) => (
              <Grid size={{ xs: 12, md: 4 }} key={feature.title}>
                <SlideIn direction="up" delay={index * 0.1} distance={50}>
                  <Card
                    sx={{
                      p: { xs: 3, md: 4 },
                      height: '100%',
                      textAlign: 'center',
                      borderTop: '4px solid',
                      borderColor: 'primary.main',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 0 }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          backgroundColor: 'primary.light',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 2,
                          fontSize: '2rem',
                        }}
                      >
                        {feature.icon}
                      </Box>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          fontWeight: 700,
                          mb: 2,
                          fontSize: { xs: '1.125rem', md: '1.25rem' },
                        }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          fontSize: { xs: '0.875rem', md: '0.9375rem' },
                          lineHeight: 1.7,
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </SlideIn>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 応募フォーム */}
      <PartnerForm />
    </>
  );
}

