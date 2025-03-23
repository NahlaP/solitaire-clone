'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import UnitList from '../unit-list';
import UnitNewEditForm from '../unit-new-edit-form';

export function UnitListView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Units"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'List' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <UnitList />
    </DashboardContent>
  );
}
