import { getPageData } from '@/utils/dataLoader';
import { getPageData as getHomepageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import ContentSection from '@/components/services/ContentSection';
import StatsDisplay from '@/components/services/StatsDisplay';
import RelatedServices from '@/components/services/RelatedServices';
import CTASection from '@/components/home/CTASection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'これがタケヤデンキ - 運命の1台を届ける | タケヤ電機株式会社',
  description: '単に家電を販売するだけでなく、お客様一人ひとりに最適な「運命の1台」をお届けします。家電からリフォームまで幅広く対応。',
};

export default async function AboutServicePage() {
  const data = await getPageData('about_takeyadenki.json');
  const homepageData = await getHomepageData('homepage.json');

  // 関連サービス（他の2つ）
  const relatedServices = homepageData.services.items.filter(
    (item: any) => item.id !== 'about'
  );

  // CTA用のデータ
  const ctaData = {
    title: 'サービスについてのご相談',
    description: '運命の1台を見つけるお手伝いをさせてください。お気軽にお問い合わせください。',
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
      <PageHero title="運命の1台、届けます。" subtitle="これがタケヤデンキ" />

      {data.sections.map((section: any, index: number) => {
        // 統計情報セクション
        if (section.statistics) {
          return (
            <StatsDisplay
              key={index}
              heading={section.heading}
              content={section.content}
              stats={[
                {
                  value: section.statistics.annual_visitors,
                  unit: '名',
                  label: '年間来場者',
                },
                {
                  value: section.statistics.annual_groups,
                  unit: '組',
                  label: '年間組数',
                },
                {
                  value: new Date().getFullYear() - section.statistics.started_year,
                  unit: '年',
                  label: '継続年数',
                },
              ]}
              backgroundColor={index % 2 === 0 ? '#FFFFFF' : '#F8F9FA'}
            />
          );
        }

        // 通常のコンテンツセクション
        return (
          <ContentSection
            key={index}
            sectionTitle={section.section_title}
            heading={section.heading}
            subheading={section.subheading}
            content={section.content}
            image={`/images/services/about-${index + 1}.jpg`}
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

