'use client';

import { Container, Typography, Box, Grid } from '@mui/material';
import MonthCard from './MonthCard';
import FadeIn from '@/components/animations/FadeIn';

interface Event {
  event_name: string;
  period?: string;
  description?: string;
  frequency?: string;
}

interface MonthData {
  month: number;
  month_name: string;
  events: Event[];
}

interface EventCalendarProps {
  title: string;
  months: MonthData[];
}

export default function EventCalendar({ title, months }: EventCalendarProps) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: '#FFFFFF',
      }}
    >
      <Container maxWidth="lg">
        <FadeIn delay={0.1}>
          <Typography
            variant="h2"
            component="h2"
            align="center"
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              mb: { xs: 4, md: 6 },
            }}
          >
            {title}
          </Typography>
        </FadeIn>

        <Grid container spacing={2} sx={{ mt: 4 }}>
          {months.map((month, index) => (
            <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }} key={month.month}>
              <MonthCard
                month={month.month}
                monthName={month.month_name}
                events={month.events}
                index={index}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

