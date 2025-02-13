'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import Form06NewEditForm from '../form06-new-edit-form';

type Props = {
  unitId: string;
};

export function Form06CreateView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="FORM 06 - MEP DETAIL DESIGN SUBMISSION LIST"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'New Form 06' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <Form06NewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
