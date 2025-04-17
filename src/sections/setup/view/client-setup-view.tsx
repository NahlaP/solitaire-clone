'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent, DashboardLayout } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import NewClientForm from '../cliet-setup-form';
import { useAuthContext } from 'src/auth/hooks';
import { Box } from '@mui/material';

export function ClientSetupView() {

  const { user } = useAuthContext();

  if (user && !user.isSetup) return (
    <DashboardContent>
      <Box p={4}>
        <NewClientForm />
      </Box>
    </DashboardContent>
  )

  return (
    <DashboardLayout>
      <DashboardContent>
        {/* <CustomBreadcrumbs
          heading="Tickets"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'List' }]}
          sx={{ mb: { xs: 3, md: 5 } }}
        /> */}

        <NewClientForm />
      </DashboardContent>
    </DashboardLayout>
  );
}
