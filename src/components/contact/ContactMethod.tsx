'use client';

import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import StoreIcon from '@mui/icons-material/Store';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SlideIn from '@/components/animations/SlideIn';

interface ContactMethodProps {
  icon: 'phone' | 'email' | 'store';
  title: string;
  description: string;
  action: string;
  color: 'primary' | 'secondary' | 'success';
  onClick?: () => void;
  scrollToId?: string;
  href?: string;
  index: number;
}

export default function ContactMethod({
  icon,
  title,
  description,
  action,
  color,
  onClick,
  scrollToId,
  href,
  index,
}: ContactMethodProps) {
  const iconMap = {
    phone: PhoneIcon,
    email: EmailIcon,
    store: StoreIcon,
  };

  const IconComponent = iconMap[icon];

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (scrollToId) {
      const element = document.getElementById(scrollToId);
      element?.scrollIntoView({ behavior: 'smooth' });
    } else if (href) {
      window.location.href = href;
    }
  };

  return (
    <SlideIn direction="up" delay={index * 0.1} distance={50}>
      <Card
        onClick={handleClick}
        sx={{
          p: { xs: 3, md: 4 },
          textAlign: 'center',
          height: '100%',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: onClick || scrollToId || href ? 'pointer' : 'default',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          },
        }}
      >
        <CardContent sx={{ p: 0 }}>
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: `${color}.light`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 3,
            }}
          >
            <IconComponent
              sx={{
                fontSize: 40,
                color: `${color}.main`,
              }}
            />
          </Box>
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 700,
              mb: 1.5,
              fontSize: { xs: '1.125rem', md: '1.25rem' },
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              mb: 3,
              fontSize: { xs: '0.875rem', md: '0.9375rem' },
            }}
          >
            {description}
          </Typography>
          {(onClick || scrollToId || href) && (
            <Button
              variant="outlined"
              color={color}
              endIcon={<ArrowForwardIcon />}
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              {action}
            </Button>
          )}
        </CardContent>
      </Card>
    </SlideIn>
  );
}

