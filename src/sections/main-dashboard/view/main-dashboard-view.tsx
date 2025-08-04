'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useAuthContext } from 'src/auth/hooks';
import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import UnitList from '../unit-list';
import FloorPlan from '../floor-plan';
import { FloorPlanProvider } from '../floor-plan-context';

// ----------------------------------------------------------------------

export function MainDashboardView() {
  const { user } = useAuthContext();
  const router = useRouter();

  return (
    <DashboardContent maxWidth="xl">
      {/*  <CustomBreadcrumbs
        heading="Dashboard"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Main' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      /> */}

      <FloorPlanProvider>
        <Box
          sx={{ display: 'flex', flexDirection: 'column', gap: 3, height: 'calc(100vh - 200px)' }}
        >
          <Grid container spacing={3} disableEqualOverflow sx={{ height: '100%', flex: 1 }}>
            <Grid xs={12} md={3} lg={2.5} sx={{ height: '100%' }}>
              <Box sx={{ height: '600px', overflow: 'hidden' }}>
                <UnitList />
              </Box>
            </Grid>

            <Grid xs={12} md={9} lg={9.5} sx={{ height: '100%' }}>
              <Box sx={{ height: '600px', overflow: 'hidden' }}>
                <FloorPlan />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </FloorPlanProvider>
    </DashboardContent>
  );
}
