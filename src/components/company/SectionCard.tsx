'use client';

import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import Link from 'next/link';
import SlideIn from '@/components/animations/SlideIn';

interface SectionCardProps {
  title: string;
  description: string;
  link: string;
  icon: string;
  index: number;
}

export default function SectionCard({
  title,
  description,
  link,
  icon,
  index,
}: SectionCardProps) {
  return (
    <SlideIn direction="up" delay={index * 0.1} distance={50}>
      <Box
        component={Link}
        href={link}
        sx={{
          textDecoration: 'none',
          display: 'block',
        }}
      >
        <Card
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            },
          }}
        >
          <CardContent
            sx={{
              flexGrow: 1,
              p: { xs: 3, md: 4 },
              textAlign: 'center',
            }}
          >
            <Typography
              sx={{
                fontSize: '4rem',
                mb: 2,
              }}
            >
              {icon}
            </Typography>
            <Typography
              variant="h5"
              component="h3"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: 'text.primary',
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                mb: 3,
              }}
            >
              {description}
            </Typography>
            <Button
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: 'primary.main',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
              }}
            >
              詳細を見る
            </Button>
          </CardContent>
        </Card>
      </Box>
    </SlideIn>
  );
}

