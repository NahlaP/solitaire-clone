'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/FORMHGP.json";

import FormHGPNewEditForm from '../formHGP-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
};

export function FormHGPEditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "":
            "HOARDING GRAPHICS AND PAYMENT"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form Hoarding Graphics' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormHGPNewEditForm unitNo={unitId} currentFormHGP={DATA} />
      </div>
    </DashboardContent>
  );
}