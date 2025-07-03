'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormMaterialSampleNewEditForm from 'src/sections/forms/formMaterialSample/formMaterialSample-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
};

export function MaterialSampleCreateView({ unitId }: Props) {
  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading={isMobile ? 'MATERIAL SAMPLES' : 'MATERIAL SAMPLES LIST'}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Material Samples' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormMaterialSampleNewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
