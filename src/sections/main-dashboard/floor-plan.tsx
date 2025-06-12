'use client';

import { Box, Card, CardHeader, Tabs, Tab } from '@mui/material';

import { useTabs } from 'src/hooks/use-tabs';
import { varAlpha } from 'src/theme/styles';

import GroundFloor from 'src/assets/illustrations/ground-floor';
import FirstFloor from 'src/assets/illustrations/first-floor';
import SecondFloor from 'src/assets/illustrations/second-floor';

export default function FloorPlan() {
  const tabs = useTabs('gf');

  const TAB_OPTIONS = [
    { value: 'gf', label: 'Ground Floor' },
    { value: '1f', label: 'First Floor' },
    { value: '2f', label: 'Second Floor' },
  ];

  return (
    <Box display="flex" flexDirection="column" gap={3} sx={{ height: 500 }}>
      <Card>
        <CardHeader title="Floor Map" />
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
      </Card>
    </Box>
  );
}
