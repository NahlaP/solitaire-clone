'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormCivilDefenseDrawingNewEditForm from 'src/sections/forms/formCivilDefenseDrawing/formCivilDefenseDrawing-new-edit-form';
import { ICivilDefenseDrawing } from 'src/types/forms/formCivilDefenseDrawing';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
  data: ICivilDefenseDrawing;
};

export function CivilDefenseDrawingEditView({ unitId, data }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="CIVIL DEFENSE DRAWING DOCUMENT LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Civil Defense Drawing' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={data.statusId === 2 && <Chip />}
      />

      <FormCivilDefenseDrawingNewEditForm unitNo={unitId} currentFormCivilDefenseDrawing={data} />
    </DashboardContent>
  );
}
