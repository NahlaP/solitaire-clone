'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormMaterialSampleNewEditForm from 'src/sections/forms/formMaterialSample/formMaterialSample-new-edit-form';

type Props = {
  unitId: string;
};

export function MaterialSampleCreateView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Material Samples List"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Material Samples', href: paths.dashboard.tickets.root },
          { name: 'List' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormMaterialSampleNewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
