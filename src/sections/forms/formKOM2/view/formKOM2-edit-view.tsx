'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FORMKOM2DATA from "@units/GF-09/FORMKOM2.json";

import FormKOM2NewEditForm from '../formKOM2-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
};

export function FormKOM2EditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="MOM | Tory Burch"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'MOM' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORMKOM2DATA.recordStatus === "APPROVED" && <Chip />}
      />
      <FormKOM2NewEditForm unitNo={unitId} currentFormKOM2={FORMKOM2DATA} />
    </DashboardContent>
  );
}