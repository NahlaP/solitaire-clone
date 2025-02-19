'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/FORMHGI.json";

import FormHGINewEditForm from '../formHGI-new-edit-form';

type Props = {
  unitId: string;
};

export function FormHGIEditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="HOARDING GRAPHICS INSTALLATION"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Form Hoarding Graphics Installation' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <FormHGINewEditForm unitNo={unitId} currentFormHGI={DATA} />
    </DashboardContent>
  );
}
