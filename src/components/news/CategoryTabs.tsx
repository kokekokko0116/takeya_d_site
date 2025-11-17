'use client';

import { Tabs, Tab, Box } from '@mui/material';
import { useState } from 'react';

interface CategoryTabsProps {
  selectedCategory: string;
  onChange: (category: string) => void;
}

export default function CategoryTabs({
  selectedCategory,
  onChange,
}: CategoryTabsProps) {
  const categories = [
    { value: 'all', label: 'すべて' },
    { value: 'news', label: 'お知らせ' },
    { value: 'events', label: 'イベント' },
    { value: 'campaign', label: 'キャンペーン' },
    { value: 'sale', label: 'セール' },
  ];

  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    onChange(newValue);
  };

  return (
    <Box
      sx={{
        mb: 4,
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Tabs
        value={selectedCategory}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          '& .MuiTab-root': {
            fontSize: { xs: '0.875rem', md: '1rem' },
            fontWeight: 600,
            textTransform: 'none',
            minHeight: 48,
          },
          '& .Mui-selected': {
            color: 'primary.main',
          },
        }}
      >
        {categories.map((category) => (
          <Tab key={category.value} label={category.label} value={category.value} />
        ))}
      </Tabs>
    </Box>
  );
}

