'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormHGINewEditForm from '../formHGI-new-edit-form';

type Props = {
  unitId: string;
};

export function FormHGICreateView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="HOARDING GRAPHICS INSTALLATION"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form Hoarding Graphics Installation' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormHGINewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
