'use client';

import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Box,
  Button,
  Chip,
} from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SlideIn from '@/components/animations/SlideIn';

interface NewsCardProps {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt?: string;
  image: string;
  link: string;
}

function getCategoryColor(category: string): string {
  const colors: { [key: string]: string } = {
    お知らせ: '#1E51A2',
    イベント: '#F3981E',
    キャンペーン: '#FF6B6B',
    セール: '#27AE60',
  };
  return colors[category] || '#757575';
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

export default function NewsCard({
  id,
  date,
  category,
  title,
  excerpt,
  image,
  link,
}: NewsCardProps) {
  return (
    <SlideIn direction="up" distance={50}>
      <Card
        component={Link}
        href={link}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer',
          textDecoration: 'none',
          position: 'relative',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          },
        }}
      >
        {/* サムネイル画像 */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: 200,
            overflow: 'hidden',
          }}
        >
          <Image
            src={image || '/images/news/default.jpg'}
            alt={title}
            fill
            style={{
              objectFit: 'cover',
              transition: 'transform 0.3s ease',
            }}
            sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
          />

          {/* カテゴリーバッジ */}
          <Box
            sx={{
              position: 'absolute',
              top: 16,
              left: 16,
            }}
          >
            <Chip
              label={category}
              size="small"
              sx={{
                backgroundColor: getCategoryColor(category),
                color: 'white',
                fontWeight: 600,
                fontSize: '0.75rem',
              }}
            />
          </Box>
        </Box>

        <CardContent sx={{ flexGrow: 1, p: { xs: 2, md: 3 } }}>
          {/* 日付 */}
          <Typography
            variant="caption"
            sx={{
              display: 'flex',
              alignItems: 'center',
              mb: 1.5,
              color: 'text.secondary',
              fontSize: { xs: '0.75rem', md: '0.8125rem' },
            }}
          >
            <CalendarTodayIcon sx={{ fontSize: 16, mr: 0.5 }} />
            {formatDate(date)}
          </Typography>

          {/* タイトル */}
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 600,
              mb: excerpt ? 1.5 : 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              color: 'text.primary',
              fontSize: { xs: '1rem', md: '1.125rem' },
              lineHeight: 1.5,
            }}
          >
            {title}
          </Typography>

          {/* 抜粋 */}
          {excerpt && (
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                fontSize: { xs: '0.875rem', md: '0.9375rem' },
                lineHeight: 1.7,
              }}
            >
              {excerpt}
            </Typography>
          )}
        </CardContent>

        {/* 続きを読むリンク */}
        <CardActions sx={{ p: { xs: 1, md: 2 }, pt: 0 }}>
          <Button
            size="small"
            endIcon={<ArrowForwardIcon />}
            sx={{
              ml: 'auto',
              color: 'primary.main',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'primary.light',
              },
            }}
          >
            続きを読む
          </Button>
        </CardActions>
      </Card>
    </SlideIn>
  );
}

