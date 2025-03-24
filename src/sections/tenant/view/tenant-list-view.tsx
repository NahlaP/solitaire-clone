'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import TenantList from '../tenant-list';

export function TenantListView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Tenant"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'List' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <TenantList />
    </DashboardContent>
  );
}
