import { getPageData } from '@/utils/dataLoader';
import { getPageData as getHomepageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import QuoteSection from '@/components/services/QuoteSection';
import ContentSection from '@/components/services/ContentSection';
import RelatedServices from '@/components/services/RelatedServices';
import CTASection from '@/components/home/CTASection';
import { Container, Typography, Box } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'タケヤデンキの挑戦 - 「こんにちは」から始まる関係 | タケヤ電機株式会社',
  description: 'いつも名前で呼んでいる担当者がいて、顔を見ただけでお客様の名前がわかる。私たちが目指すのはそういうお店です。',
};

export default async function ChallengeServicePage() {
  const data = await getPageData('takeyadenki_challenge.json');
  const homepageData = await getHomepageData('homepage.json');

  // 関連サービス（他の2つ）
  const relatedServices = homepageData.services.items.filter(
    (item: any) => item.id !== 'challenge'
  );

  // CTA用のデータ
  const ctaData = {
    title: 'お客様との絆を大切に',
    description: '「こんにちは」から始まる関係を築きませんか？お気軽にお問い合わせください。',
    primary_cta: {
      text: 'お問い合わせ',
      link: '/contact',
    },
    secondary_cta: {
      text: '店舗を探す',
      link: '/stores',
    },
    phone: {
      label: 'お電話でのお問い合わせ',
      number: '087-843-7744',
    },
  };

  return (
    <>
      <PageHero title="「こんにちは」から始まる関係" subtitle="タケヤデンキの挑戦" />

      {data.sections.map((section: any, index: number) => {
        // 引用符セクション（店内接客）
        if (section.section_title === '店内接客') {
          return (
            <QuoteSection
              key={index}
              heading={section.heading}
              subheading={section.subheading}
              content={section.content}
              closing={section.closing}
              backgroundColor={index % 2 === 0 ? '#FFFFFF' : '#F8F9FA'}
            />
          );
        }

        // キーフレーズセクション（社員教育）
        if (section.key_phrase) {
          return (
            <Box
              key={index}
              component="section"
              sx={{
                py: { xs: 8, md: 12 },
                backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#F8F9FA',
              }}
            >
              <Container maxWidth="lg">
                <FadeIn delay={0.1}>
                  <Typography
                    variant="h2"
                    component="h2"
                    align="center"
                    sx={{
                      fontSize: { xs: '2rem', md: '3.5rem' },
                      fontWeight: 700,
                      color: 'secondary.main',
                      mb: 4,
                      lineHeight: 1.3,
                    }}
                  >
                    {section.key_phrase}
                  </Typography>
                </FadeIn>
                <FadeIn delay={0.2} direction="up">
                  <Typography
                    variant="body1"
                    align="center"
                    sx={{
                      fontSize: { xs: '1rem', md: '1.125rem' },
                      lineHeight: 1.9,
                      color: 'text.secondary',
                      maxWidth: 800,
                      mx: 'auto',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {section.content}
                  </Typography>
                </FadeIn>
              </Container>
            </Box>
          );
        }

        // 通常のコンテンツセクション
        return (
          <ContentSection
            key={index}
            sectionTitle={section.section_title}
            heading={section.heading}
            content={section.content}
            closing={section.closing}
            image={`/images/services/challenge-${index + 1}.jpg`}
            imageAlt={section.heading}
            reverse={index % 2 === 1}
            backgroundColor={index % 2 === 0 ? '#FFFFFF' : '#F8F9FA'}
          />
        );
      })}

      <RelatedServices services={relatedServices} />

      <CTASection data={ctaData} />
    </>
  );
}

