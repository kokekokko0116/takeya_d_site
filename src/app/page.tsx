import HeroSection from '@/components/home/HeroSection';
import IntroSection from '@/components/home/IntroSection';
import ServicesSection from '@/components/home/ServicesSection';
import StoresSection from '@/components/home/StoresSection';
import NewsSection from '@/components/home/NewsSection';
import RecruitSection from '@/components/home/RecruitSection';
import CTASection from '@/components/home/CTASection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'タケヤ電機株式会社 | 香川県の家電販売・リフォーム',
  description: '香川県の地域密着型家電販売店。家電からリフォームまで、お客様の「運命の1台」をお届けします。創業70周年。',
  openGraph: {
    title: 'タケヤ電機株式会社',
    description: '運命の1台、届けます。',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <StoresSection />
      <NewsSection />
      <RecruitSection />
      <CTASection />
    </>
  );
}
