import { getPageData } from '@/utils/dataLoader';
import { getPageData as getHomepageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import StatsSection from '@/components/company/StatsSection';
import SectionCard from '@/components/company/SectionCard';
import { Container, Typography, Box, Grid } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '会社案内 | タケヤ電機株式会社',
  description: '1949年創業、香川県の地域密着型家電販売店。70年の歴史と共に歩んできました。',
};

export default async function CompanyPage() {
  const homepageData = await getHomepageData('homepage.json');

  // 統計データ
  const stats = [
    { number: 70, unit: '周年', label: '創業からの年数' },
    { number: 30, unit: '名', label: '社員数' },
    { number: 4, unit: '店舗', label: '香川県内の拠点' },
    { number: 4000, unit: '名', label: '年間イベント来場者' },
  ];

  // 3つのセクション
  const sections = [
    {
      title: '会社概要',
      description: '会社情報、代表メッセージ、沿革をご紹介します。',
      link: '/company/outline',
      icon: '🏢',
    },
    {
      title: '企業理念',
      description: '「常に親切、常に熱心、常に正直」をモットーに。',
      link: '/company/vision',
      icon: '💡',
    },
    {
      title: '経営戦略',
      description: 'タケヤデンキで買うことの価値と戦略的取り組み。',
      link: '/company/strategy',
      icon: '📈',
    },
  ];

  return (
    <>
      <PageHero title="タケヤ電機について" subtitle="70年の歴史" />

      {/* 3つのセクションへの導線 */}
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
              会社案内
            </Typography>
          </FadeIn>

          <Grid container spacing={{ xs: 3, md: 4 }}>
            {sections.map((section, index) => (
              <Grid size={{ xs: 12, md: 4 }} key={index}>
                <SectionCard
                  title={section.title}
                  description={section.description}
                  link={section.link}
                  icon={section.icon}
                  index={index}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <StatsSection
        title="数字で見るタケヤデンキ"
        stats={stats}
      />
    </>
  );
}

