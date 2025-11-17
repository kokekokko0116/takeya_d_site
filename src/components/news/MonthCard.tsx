'use client';

import { Paper, Typography, Box, Chip } from '@mui/material';
import SlideIn from '@/components/animations/SlideIn';

interface Event {
  event_name: string;
  period?: string;
  description?: string;
  frequency?: string;
}

interface MonthCardProps {
  month: number;
  monthName: string;
  events: Event[];
  index: number;
}

export default function MonthCard({
  month,
  monthName,
  events,
  index,
}: MonthCardProps) {
  const hasEvents = events.length > 0;

  return (
    <SlideIn
      direction="up"
      delay={index * 0.05}
      distance={30}
    >
      <Paper
        elevation={hasEvents ? 4 : 1}
        sx={{
          p: 2,
          textAlign: 'center',
          height: '100%',
          backgroundColor: hasEvents ? '#F8F9FA' : 'white',
          border: '2px solid',
          borderColor: hasEvents ? 'primary.main' : 'grey.200',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: hasEvents ? 'pointer' : 'default',
          '&:hover': {
            borderColor: 'primary.main',
            transform: hasEvents ? 'scale(1.05)' : 'none',
            boxShadow: hasEvents ? 6 : 1,
          },
        }}
      >
        <Typography
          variant="h6"
          component="h3"
          sx={{
            fontWeight: 700,
            color: hasEvents ? 'primary.main' : 'text.secondary',
            mb: hasEvents ? 1.5 : 0,
            fontSize: { xs: '1rem', md: '1.125rem' },
          }}
        >
          {monthName}
        </Typography>

        {hasEvents && (
          <Box sx={{ mt: 1 }}>
            {events.map((event, i) => (
              <Chip
                key={i}
                label={event.event_name}
                size="small"
                sx={{
                  mt: 0.5,
                  fontSize: '0.7rem',
                  backgroundColor: 'primary.main',
                  color: 'white',
                  fontWeight: 600,
                  height: 24,
                }}
              />
            ))}
          </Box>
        )}
      </Paper>
    </SlideIn>
  );
}

