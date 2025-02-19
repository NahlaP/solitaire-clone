'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/FORMHGP.json";

import FormHGPNewEditForm from '../formHGP-new-edit-form';

type Props = {
  unitId: string;
};

export function FormHGPEditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="HOARDING GRAPHICS AND PAYMENT"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Form Hoarding Graphics' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormHGPNewEditForm unitNo={unitId} currentFormHGP={DATA} />
    </DashboardContent>
  );
}
