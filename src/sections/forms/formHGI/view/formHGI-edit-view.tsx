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
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading="HOARDING GRAPHICS INSTALLATION"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form Hoarding Graphics Installation' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
        />
      </div>
      <div style={{ marginTop: '100px' }}>
        <FormHGINewEditForm unitNo={unitId} currentFormHGI={DATA} />
      </div>
    </DashboardContent>
  );
}