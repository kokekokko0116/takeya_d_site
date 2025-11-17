'use client';

import { Card, CardMedia, CardContent, Typography, Box, Chip } from '@mui/material';
import Image from 'next/image';
import PersonIcon from '@mui/icons-material/Person';
import SlideIn from '@/components/animations/SlideIn';

interface StaffProfileProps {
  name: string;
  joinedDate: string;
  hometown?: string;
  hobbies?: string[];
  certifications: string[];
  message: string;
  image?: string;
}

export default function StaffProfile({
  name,
  joinedDate,
  hometown,
  hobbies,
  certifications,
  message,
  image,
}: StaffProfileProps) {
  const hasImage = image && image.trim() !== '';
  return (
    <SlideIn direction="up" distance={50}>
      <Card
        sx={{
          height: '100%',
          width: '100%',
          maxWidth: { xs: '100%', sm: '400px', md: '400px' },
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
            transform: 'translateY(-4px)',
          },
        }}
      >
        {/* 写真 */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: 280,
            flexShrink: 0,
            backgroundColor: hasImage ? 'transparent' : '#E0E0E0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {hasImage ? (
            <Image
              src={image}
              alt={name}
              fill
              style={{
                objectFit: 'cover',
              }}
              sizes="(max-width: 600px) 100vw, 50vw"
            />
          ) : (
            <PersonIcon
              sx={{
                fontSize: 120,
                color: '#9E9E9E',
              }}
            />
          )}
        </Box>

        {/* コンテンツ */}
        <CardContent
          sx={{
            flex: 1,
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            minHeight: 320,
          }}
        >
          <Typography
            variant="h5"
            component="h3"
            sx={{
              fontSize: '1.25rem',
              fontWeight: 700,
              mb: 1,
              color: 'text.primary',
            }}
          >
            {name}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              mb: 2,
              fontSize: '0.875rem',
            }}
          >
            入社: {joinedDate}
            {hometown && ` | 出身: ${hometown}`}
          </Typography>

          {certifications.length > 0 && (
            <Box sx={{ mb: 2, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {certifications.map((cert, index) => (
                <Chip
                  key={index}
                  label={cert}
                  size="small"
                  sx={{
                    backgroundColor: 'primary.main',
                    color: 'white',
                    fontWeight: 500,
                    fontSize: '0.75rem',
                  }}
                />
              ))}
            </Box>
          )}

          {hobbies && hobbies.length > 0 && (
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                mb: 2,
                fontSize: '0.875rem',
              }}
            >
              趣味: {hobbies.join('、')}
            </Typography>
          )}

          {/* メッセージ */}
          <Box
            sx={{
              position: 'relative',
              pl: 2,
              mt: 'auto',
            }}
          >
            <Typography
              sx={{
                fontSize: '2.5rem',
                lineHeight: 1,
                color: 'primary.main',
                opacity: 0.2,
                position: 'absolute',
                top: -8,
                left: 0,
                fontFamily: 'serif',
              }}
            >
              "
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontSize: '0.875rem',
                lineHeight: 1.7,
                color: 'text.secondary',
                fontStyle: 'italic',
                whiteSpace: 'pre-line',
                display: '-webkit-box',
                WebkitLineClamp: 4,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {message}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </SlideIn>
  );
}

