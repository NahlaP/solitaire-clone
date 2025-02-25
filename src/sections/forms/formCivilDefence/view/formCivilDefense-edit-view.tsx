'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/FORMCIVNOC.json";

import FormCivilDefenseNewEditForm from '../formCivilDefence-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
};

export function FormCivilDefenseEditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "":
            "Civil Defense Form NOC"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Civil Defense Form NOC' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormCivilDefenseNewEditForm unitNo={unitId} currentFormHGI={DATA} />
      </div>
    </DashboardContent>
  );
}