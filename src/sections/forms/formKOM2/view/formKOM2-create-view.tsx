'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormKOM2NewEditForm from '../formKOM2-new-edit-form';

type Props = {
  unitId: string;
};

export function FormKOM2CreateView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="KICK-OFF ACKNOWLEDGEMENT"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'New KOK' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormKOM2NewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
