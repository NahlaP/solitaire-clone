'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM09ADATA from "@units/GF-09/FORM09A.json";
import Form09ANewEditForm from '../form09A-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm09A } from 'src/types/forms/form09A';

type Props = {
  unitId: string;
  data: IForm09A
}

export function Form09AEditView({ unitId, data }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 09A":
            "FORM 09A - SITE MOBILIZATION NOC NOTIFICATION"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 09A' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form09ANewEditForm unitNo={unitId} currentForm09A={data} />
      </div>
    </DashboardContent>
  );
}