'use client';

import { DashboardContent } from 'src/layouts/dashboard';
import UnitList from '../unit-list';
import Grid from '@mui/material/Unstable_Grid2';
import UnitLine from '../unit-line';
import FloorPlan from '../floor-plan';
import { useAuthContext } from 'src/auth/hooks';
import { Box, Button } from '@mui/material';
import { useRouter } from 'next/navigation';

const fakeData = [
  {
    name: 'Series 1',
    data: [10, 41, 35, 51, 49, 62, 69, 91, 148],
  },
  {
    name: 'Series 2',
    data: [23, 42, 35, 27, 43, 22, 17, 29, 35],
  },
];

export default function NewDashboard() {
  const { user } = useAuthContext();
  const router = useRouter();

  return (
    <DashboardContent>
      <Grid container spacing={3} disableEqualOverflow>
        <Grid xs={12} md={4}>
          <UnitList />
        </Grid>
        {/*<Grid xs={12} md={8}>
          <UnitLine />
        </Grid> */}
        <Grid xs={12} md={8}>
          <FloorPlan />
        </Grid>
      </Grid>
      {user?.role === 'SMT' && (
        <Box display="flex" justifyContent="end" mt={3}>
          <Button
            variant="contained"
            size="large"
            color="primary"
            fullWidth={false}
            onClick={() => router.push('/ptlf')}
          >
            Add PTLF
          </Button>
        </Box>
      )}
    </DashboardContent>
  );
}
