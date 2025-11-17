'use client';

import { Card, CardContent, Typography, Box } from '@mui/material';
import SlideIn from '@/components/animations/SlideIn';

interface VisionCardProps {
  principle: string;
  description: string;
  details: string[];
  index: number;
}

export default function VisionCard({
  principle,
  description,
  details,
  index,
}: VisionCardProps) {
  return (
    <SlideIn direction="up" delay={index * 0.1} distance={50}>
      <Card
        sx={{
          height: '100%',
          p: { xs: 3, md: 4 },
          borderTop: '4px solid',
          borderColor: index % 2 === 0 ? 'primary.main' : 'secondary.main',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          },
        }}
      >
        <CardContent sx={{ p: 0 }}>
          <Typography
            variant="h5"
            component="h3"
            sx={{
              fontSize: { xs: '1.25rem', md: '1.5rem' },
              fontWeight: 700,
              mb: 2,
              color: index % 2 === 0 ? 'primary.main' : 'secondary.main',
            }}
          >
            {principle}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontWeight: 600,
              fontSize: { xs: '1rem', md: '1.1rem' },
              borderLeft: '3px solid',
              borderColor: 'grey.300',
              pl: 2,
              mb: 2,
              color: 'text.primary',
              lineHeight: 1.7,
            }}
          >
            {description}
          </Typography>
          <Box component="ul" sx={{ pl: 2, m: 0 }}>
            {details.map((detail, i) => (
              <Box component="li" key={i} sx={{ mb: 1 }}>
                <Typography
                  variant="body2"
                  sx={{
                    lineHeight: 1.7,
                    color: 'text.secondary',
                    fontSize: { xs: '0.875rem', md: '0.9375rem' },
                  }}
                >
                  {detail}
                </Typography>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </SlideIn>
  );
}

