'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/FORMCIVNOC.json";

import FormCivilDefenseNewEditForm from '../formCivilDefence-new-edit-form';

type Props = {
  unitId: string;
};

export function FormCivilDefenseEditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Civil Defense Form NOC"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Civil Defense Form NOC' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormCivilDefenseNewEditForm unitNo={unitId} currentFormHGI={DATA} />
    </DashboardContent>
  );
}
