'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/FORMHGR.json";

import FormHGRNewEditForm from '../formHGR-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
};

export function FormHGREditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "":
            "HOARDING GRAPHICS REMOVAL"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form Hoarding Graphics Removal' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormHGRNewEditForm unitNo={unitId} currentFormHGR={DATA} />
      </div>
    </DashboardContent>
  );
}