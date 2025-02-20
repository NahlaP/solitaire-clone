'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/FORMHGR.json";

import FormHGRNewEditForm from '../formHGR-new-edit-form';

type Props = {
  unitId: string;
};

export function FormHGREditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading="HOARDING GRAPHICS REMOVAL"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form Hoarding Graphics Removal' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
        />
      </div>
      <div style={{ marginTop: '100px' }}>
        <FormHGRNewEditForm unitNo={unitId} currentFormHGR={DATA} />
      </div>
    </DashboardContent>
  );
}