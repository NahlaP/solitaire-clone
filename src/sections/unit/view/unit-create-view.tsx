'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import UnitNewEditForm from '../unit-new-edit-form';

export function UnitCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Units"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Unit List', href: paths.dashboard.units.root },
          { name: 'New Unit' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <UnitNewEditForm />
    </DashboardContent>
  );
}
