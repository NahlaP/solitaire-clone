'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormKOMNewEditForm from '../formKOM-new-edit-form';

type Props = {
  unitId: string;
};

export function FormKOMCreateView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="FORM KOM - KICK-OFF MEETING"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'New Form KOM' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormKOMNewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
