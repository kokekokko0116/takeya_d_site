import { getPageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import PropertyForm from '@/components/contact/PropertyForm';
import { Container, Typography, Box, TableContainer, Table, TableBody, TableRow, TableCell, Paper, Grid } from '@mui/material';
import Image from 'next/image';
import FadeIn from '@/components/animations/FadeIn';
import SlideIn from '@/components/animations/SlideIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '店舗物件募集 | タケヤ電機株式会社',
  description: '香川県内での店舗物件を募集しています。商業施設、店舗、事務所など、お気軽にお問い合わせください。',
};

export default async function PropertyPage() {
  const data = await getPageData('property_recruitment.json');

  return (
    <>
      <PageHero title="店舗物件募集" />

      {/* 募集要項 */}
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
              募集要項
            </Typography>
          </FadeIn>

          <TableContainer component={Paper} sx={{ mt: 4 }}>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell
                    component="th"
                    scope="row"
                    sx={{
                      fontWeight: 700,
                      backgroundColor: '#F8F9FA',
                      width: '30%',
                    }}
                  >
                    募集エリア
                  </TableCell>
                  <TableCell>{data.target_area}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    component="th"
                    scope="row"
                    sx={{
                      fontWeight: 700,
                      backgroundColor: '#F8F9FA',
                    }}
                  >
                    立地条件
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" paragraph>
                        {data.location_requirements.property_types.join('、')}
                      </Typography>
                      <Typography variant="body2">
                        計画建物: {data.location_requirements.planned_building_size}
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    component="th"
                    scope="row"
                    sx={{
                      fontWeight: 700,
                      backgroundColor: '#F8F9FA',
                    }}
                  >
                    契約条件
                  </TableCell>
                  <TableCell>
                    {data.contract_conditions.join(' または ')}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </Box>

      {/* 店舗写真ギャラリー */}
      {data.gallery_images && data.gallery_images.length > 0 && (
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
                店舗写真ギャラリー
              </Typography>
            </FadeIn>

            <Grid container spacing={{ xs: 2, md: 3 }}>
              {data.gallery_images.map((image: string, index: number) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                  <SlideIn direction="up" delay={index * 0.1} distance={50}>
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        height: { xs: 250, md: 300 },
                        borderRadius: 2,
                        overflow: 'hidden',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      }}
                    >
                      <Image
                        src={image}
                        alt={`店舗写真 ${index + 1}`}
                        fill
                        style={{
                          objectFit: 'cover',
                        }}
                        sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
                      />
                    </Box>
                  </SlideIn>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      )}

      {/* 応募フォーム */}
      <PropertyForm />
    </>
  );
}

