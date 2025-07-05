'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from '@units/GF-09/CIVDEFDRAWING.json';

import FormCivilDefenseDrawingNewEditForm from 'src/sections/forms/formCivilDefenseDrawing/formCivilDefenseDrawing-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';
import { ICivilDefenseDrawing } from 'src/types/forms/formCivilDefenseDrawing';

type Props = {
  unitId: string;
  // data: ICivilDefenseDrawing
};

export function CivilDefenseDrawingCreateView({ unitId }: Props) {
  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div
        style={{
          position: 'sticky',
          top: '64px',
          zIndex: 1,
          backgroundColor: 'rgba(255,255,255)',
          backdropFilter: 'blur(2px)',
        }}
      >
        <CustomBreadcrumbs
          heading={isMobile ? 'CIVIL DEFENSE DRAWING' : 'CIVIL DEFENSE DRAWING DOCUMENT LIST'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Civil Defense Drawing' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormCivilDefenseDrawingNewEditForm unitNo={unitId} />
      </div>
    </DashboardContent>
  );
}
