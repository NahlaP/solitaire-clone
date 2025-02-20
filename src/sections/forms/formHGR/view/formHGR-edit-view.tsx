'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/FORMHGR.json"

import FormHGRNewEditForm from '../formHGR-new-edit-form';


type Props = {
  unitId: string;
};

export function FormHGREditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="HOARDING GRAPHICS REMOVAL"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Form Hoarding Graphics Removal' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormHGRNewEditForm unitNo={unitId} currentFormHGR={DATA} />
    </DashboardContent>
  );
}
