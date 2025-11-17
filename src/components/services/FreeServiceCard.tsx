'use client';

import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import SlideIn from '@/components/animations/SlideIn';

interface FreeServiceCardProps {
  serviceName: string;
  subtitle?: string;
  frequency?: string;
  details: string;
  fee: string;
  conditions?: string;
  examples?: string[];
  targetAreas?: string[];
}

export default function FreeServiceCard({
  serviceName,
  subtitle,
  frequency,
  details,
  fee,
  conditions,
  examples,
  targetAreas,
}: FreeServiceCardProps) {
  return (
    <SlideIn direction="up" distance={50}>
      <Card
        sx={{
          height: '100%',
          p: { xs: 3, md: 4 },
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          },
        }}
      >
        <CardContent sx={{ p: 0 }}>
          {/* アイコンエリア */}
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              backgroundColor: 'primary.light',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: '2rem',
                color: 'primary.main',
                fontWeight: 700,
              }}
            >
              無
            </Typography>
          </Box>

          {/* タイトル */}
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontSize: { xs: '1.125rem', md: '1.25rem' },
              fontWeight: 700,
              mb: 1,
              color: 'text.primary',
            }}
          >
            {serviceName}
          </Typography>

          {/* サブタイトル・頻度 */}
          {(subtitle || frequency) && (
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                mb: 2,
                fontSize: { xs: '0.875rem', md: '0.9375rem' },
              }}
            >
              {subtitle || frequency}
            </Typography>
          )}

          {/* 詳細 */}
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              mb: 2,
              lineHeight: 1.7,
              fontSize: { xs: '0.875rem', md: '0.9375rem' },
            }}
          >
            {details}
          </Typography>

          {/* 例・対象エリア */}
          {examples && examples.length > 0 && (
            <Box sx={{ mb: 2 }}>
              {examples.map((example, index) => (
                <Chip
                  key={index}
                  label={example}
                  size="small"
                  sx={{
                    mr: 1,
                    mb: 1,
                    backgroundColor: 'primary.light',
                    color: 'primary.main',
                  }}
                />
              ))}
            </Box>
          )}

          {targetAreas && targetAreas.length > 0 && (
            <Box sx={{ mb: 2 }}>
              {targetAreas.map((area, index) => (
                <Chip
                  key={index}
                  label={area}
                  size="small"
                  sx={{
                    mr: 1,
                    mb: 1,
                    backgroundColor: 'primary.light',
                    color: 'primary.main',
                  }}
                />
              ))}
            </Box>
          )}

          {/* 料金・条件 */}
          <Box sx={{ mt: 'auto' }}>
            <Chip
              label={fee}
              color="primary"
              size="small"
              sx={{
                fontWeight: 600,
                mb: conditions ? 1 : 0,
              }}
            />
            {conditions && (
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  color: 'text.secondary',
                  fontSize: { xs: '0.75rem', md: '0.8125rem' },
                  mt: 1,
                }}
              >
                {conditions}
              </Typography>
            )}
          </Box>
        </CardContent>
      </Card>
    </SlideIn>
  );
}

