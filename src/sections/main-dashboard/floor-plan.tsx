'use client';

import { Box, Card, CardHeader, Tabs, Tab } from '@mui/material';

import { useTabs } from 'src/hooks/use-tabs';
import { varAlpha } from 'src/theme/styles';

//import GroundFloor from 'src/assets/illustrations/ground-floor';
import GroundFloor from 'src/assets/illustrations/solitaire-gf';
//import FirstFloor from 'src/assets/illustrations/first-floor';
import FirstFloor from 'src/assets/illustrations/solitaire-1f';
//import SecondFloor from 'src/assets/illustrations/second-floor';
import SecondFloor from 'src/assets/illustrations/solitaire-2f';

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
        <CardHeader title="Tenants Fit-Out Progress Status" />
        <Card
          sx={{
            p: 1,
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
            height: '100%',
          }}
        >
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
          <Box
            sx={{
              flex: 1,
              overflow: 'hidden',
              minHeight: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {tabs.value === 'gf' && (
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  '& svg': {
                    maxWidth: '100%',
                    maxHeight: '100%',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                  },
                }}
              >
                <GroundFloor />
              </Box>
            )}
            {tabs.value === '1f' && (
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  '& svg': {
                    maxWidth: '100%',
                    maxHeight: '100%',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                  },
                }}
              >
                <FirstFloor />
              </Box>
            )}
            {tabs.value === '2f' && (
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  '& svg': {
                    maxWidth: '100%',
                    maxHeight: '100%',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                  },
                }}
              >
                <SecondFloor />
              </Box>
            )}
          </Box>
        </Card>
      </Card>
    </Box>
  );
}
