'use client';

import { Card, CardContent, Typography, Chip } from '@mui/material';
import SlideIn from '@/components/animations/SlideIn';

interface StrategyCardProps {
  initiative: string;
  category: string;
  index: number;
}

export default function StrategyCard({
  initiative,
  category,
  index,
}: StrategyCardProps) {
  return (
    <SlideIn direction="up" delay={index * 0.1} distance={50}>
      <Card
        sx={{
          p: { xs: 2, md: 3 },
          height: '100%',
          borderLeft: '4px solid',
          borderColor: 'primary.main',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            borderColor: 'secondary.main',
            transform: 'translateX(8px)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          },
        }}
      >
        <CardContent sx={{ p: 0 }}>
          <Chip
            label={category}
            size="small"
            sx={{
              mb: 2,
              backgroundColor: 'primary.main',
              color: 'white',
              fontWeight: 600,
            }}
          />
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 600,
              fontSize: { xs: '1rem', md: '1.125rem' },
              color: 'text.primary',
              lineHeight: 1.6,
            }}
          >
            {initiative}
          </Typography>
        </CardContent>
      </Card>
    </SlideIn>
  );
}

