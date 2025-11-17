import { getPageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import NewsGrid from '@/components/news/NewsGrid';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'お知らせ・イベント | タケヤ電機株式会社',
  description: '最新のお知らせ、イベント情報、セール情報をお届けします。',
};

export default async function NewsPage() {
  const data = await getPageData('news_index.json');

  return (
    <>
      <PageHero title="お知らせ・イベント" />

      <NewsGrid news={data.news} />
    </>
  );
}

