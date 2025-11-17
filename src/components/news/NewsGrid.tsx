'use client';

import { useState, useMemo } from 'react';
import NewsCard from './NewsCard';
import CategoryTabs from './CategoryTabs';
import { Container, Typography, Box, Grid, Pagination } from '@mui/material';
import FadeIn from '@/components/animations/FadeIn';

interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt?: string;
  image: string;
  link: string;
}

interface NewsGridProps {
  news: NewsItem[];
}

// カテゴリーマッピング
const categoryMap: { [key: string]: string } = {
  news: 'お知らせ',
  events: 'イベント',
  campaign: 'キャンペーン',
  sale: 'セール',
};

export default function NewsGrid({ news }: NewsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // カテゴリーフィルター
  const filteredNews = useMemo(() => {
    if (selectedCategory === 'all') {
      return news;
    }
    const categoryName = categoryMap[selectedCategory];
    return news.filter((item) => item.category === categoryName);
  }, [news, selectedCategory]);

  // ページネーション
  const paginatedNews = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredNews.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredNews, currentPage]);

  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);

  // カテゴリー変更時にページをリセット
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: '#FFFFFF',
      }}
    >
      <Container maxWidth="lg">
        <CategoryTabs
          selectedCategory={selectedCategory}
          onChange={handleCategoryChange}
        />

        {paginatedNews.length > 0 ? (
          <>
            <Grid container spacing={{ xs: 2, md: 3 }}>
              {paginatedNews.map((newsItem, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={newsItem.id}>
                  <NewsCard
                    id={newsItem.id}
                    date={newsItem.date}
                    category={newsItem.category}
                    title={newsItem.title}
                    excerpt={newsItem.excerpt}
                    image={newsItem.image}
                    link={newsItem.link}
                  />
                </Grid>
              ))}
            </Grid>

            {totalPages > 1 && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  mt: { xs: 4, md: 6 },
                }}
              >
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_event, value) => setCurrentPage(value)}
                  color="primary"
                  size="large"
                />
              </Box>
            )}
          </>
        ) : (
          <FadeIn delay={0.1}>
            <Typography
              variant="body1"
              align="center"
              sx={{
                py: 8,
                color: 'text.secondary',
              }}
            >
              該当するニュースがありません。
            </Typography>
          </FadeIn>
        )}
      </Container>
    </Box>
  );
}

