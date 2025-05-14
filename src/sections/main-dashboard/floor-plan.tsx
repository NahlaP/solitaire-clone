'use client';

import { useState } from 'react';

import { Box, Card, Tabs, Tab } from '@mui/material';
import { Chart } from 'src/components/chart';
import { useRouter } from 'next/navigation';

import { useTabs } from 'src/hooks/use-tabs';
import { varAlpha } from 'src/theme/styles';

import { paths } from 'src/routes/paths';

import GroundFloor from 'src/assets/illustrations/ground-floor';
import FirstFloor from 'src/assets/illustrations/first-floor';
import SecondFloor from 'src/assets/illustrations/second-floor';

export default function FloorPlan() {
  const pieChartData = [
    {
      name: 'Shop Distribution',
      data: [30, 20], // Example data for pie chart
    },
  ];

  const pieChartLabels = ['OPERATIONAL', 'PROCCESING']; // Labels for the pie chart

  const rangeBarChartData = [
    {
      name: 'Project 1',
      data: [
        { x: 'Task 1', y: [new Date('2023-01-01').getTime(), new Date('2023-01-10').getTime()] },
        { x: 'Task 2', y: [new Date('2023-01-11').getTime(), new Date('2023-01-20').getTime()] },
        { x: 'Task 3', y: [new Date('2023-01-21').getTime(), new Date('2023-01-30').getTime()] },
      ],
    },
    {
      name: 'Project 2',
      data: [
        { x: 'Task 1', y: [new Date('2023-02-01').getTime(), new Date('2023-02-10').getTime()] },
        { x: 'Task 2', y: [new Date('2023-02-11').getTime(), new Date('2023-02-20').getTime()] },
        { x: 'Task 3', y: [new Date('2023-02-21').getTime(), new Date('2023-02-28').getTime()] },
      ],
    },
  ];
  const tabs = useTabs('gf');

  const TAB_OPTIONS = [
    { value: 'gf', label: 'Ground Floor' },
    { value: '1f', label: 'First Floor' },
    { value: '2f', label: 'Second Floor' },
  ];

  return (
    <Box display="flex" flexDirection="column" gap={3} sx={{ height: 500 }}>
      <Card sx={{ p: 1, flex: 1, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <Tabs
          value={tabs.value}
          onChange={tabs.onChange}
          sx={{
            px: 3,
            boxShadow: (theme) =>
              `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
          }}
        >
          {TAB_OPTIONS.map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} />
          ))}
        </Tabs>
        {tabs.value === 'gf' && <GroundFloor />}
        {tabs.value === '1f' && <FirstFloor />}
        {tabs.value === '2f' && <SecondFloor />}
      </Card>
    </Box>
  );
}
