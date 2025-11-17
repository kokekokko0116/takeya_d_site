import { getPageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import PresidentMessage from '@/components/company/PresidentMessage';
import CompanyInfo from '@/components/company/CompanyInfo';
import Timeline from '@/components/company/Timeline';
import ContentSection from '@/components/services/ContentSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '会社概要 | タケヤ電機株式会社',
  description: '1949年創業、香川県の地域密着型家電販売店。会社情報、代表メッセージ、沿革をご紹介。',
};

export default async function CompanyOutlinePage() {
  const data = await getPageData('company_outline.json');

  return (
    <>
      <PageHero title="会社概要" />

      <PresidentMessage
        title={data.greeting.title}
        philosophy={data.greeting.philosophy}
        message={data.greeting.message}
        futureVision={data.greeting.future_vision}
        closing={data.greeting.closing}
        signature={data.greeting.signature}
      />

      {/* 未来への展望 */}
      {data.greeting.future_vision && data.greeting.future_vision.length > 0 && (
        <ContentSection
          heading="未来への展望"
          content={data.greeting.closing || ''}
          backgroundColor="#F8F9FA"
        />
      )}

      <CompanyInfo
        companyName={data.company_overview.company_name}
        representative={data.company_overview.representative}
        established={data.company_overview.established}
        capital={data.company_overview.capital}
        address={data.company_overview.address}
        tel={data.company_overview.tel}
        fax={data.company_overview.fax}
        url={data.company_overview.url}
        businessActivities={data.company_overview.business_activities}
      />

      {/* 代表プロフィール */}
      <Timeline
        title="代表プロフィール"
        items={data.representative_profile.history.map((item: any) => ({
          year: parseInt(item.date.split('年')[0]) || 0,
          era: item.date.includes('昭和') ? 'S' : item.date.includes('平成') ? 'H' : item.date.includes('令和') ? 'R' : undefined,
          month: item.date.match(/(\d+)月/)?.[1] ? parseInt(item.date.match(/(\d+)月/)?.[1]) : undefined,
          event: item.event,
          details: item.details,
          position: item.position,
        }))}
        backgroundColor="#FFFFFF"
      />

      {/* 沿革 */}
      <Timeline
        title="沿革"
        items={data.chronology}
        backgroundColor="#F8F9FA"
      />
    </>
  );
}

