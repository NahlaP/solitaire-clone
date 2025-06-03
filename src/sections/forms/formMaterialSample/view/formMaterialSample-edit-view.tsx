'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormMaterialSampleNewEditForm from 'src/sections/forms/formMaterialSample/formMaterialSample-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm } from 'src/types/forms/form';
import { IMaterialSample } from 'src/types/forms/formMaterialSample';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
  data: IMaterialSample
};

export function MaterialSampleEditView({ unitId, data }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading={
          isMobile ?
          "":
          "Material Samples List"}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Material Samples', href: paths.dashboard.tickets.root },
          { name: 'List' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={data.statusId === 2 && <Chip type={"success"} message={"APPROVED"} />}
      />

      <FormMaterialSampleNewEditForm unitNo={unitId} currentFormMaterialSample={data} />
    </DashboardContent>
  );
}
