'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/CIVDEFDRAWING.json";

import FormCivilDefenseDrawingNewEditForm from 'src/sections/forms/formCivilDefenseDrawing/formCivilDefenseDrawing-new-edit-form';

type Props = {
  unitId: string;
};

export function CivilDefenseDrawingCreateView({ unitId }: Props) {
  return (
    <DashboardContent>
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading="Civil Defense Drawing Document List"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Civil Defense Drawing', href: paths.dashboard.tickets.root },
            { name: 'List' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
        />
      </div>
      <div style={{ marginTop: '100px' }}>
        <FormCivilDefenseDrawingNewEditForm unitNo={unitId} currentFormCivilDefenseDrawing={DATA} />
      </div>
    </DashboardContent>
  );
}