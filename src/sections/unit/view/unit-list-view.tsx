'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import UnitList from '../new-unit-list';

export function UnitListView() {
  return (
    <DashboardContent>
      {/* <CustomBreadcrumbs
        heading="Units"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'List' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      /> */}

      <UnitList />
    </DashboardContent>
  );
}
