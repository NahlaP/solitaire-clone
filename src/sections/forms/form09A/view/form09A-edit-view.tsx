'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM09ADATA from "@units/GF-09/FORM09A.json";
import Form09ANewEditForm from '../form09A-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
}

export function Form09AEditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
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
          action={FORM09ADATA?.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form09ANewEditForm unitNo={unitId} currentForm09A={FORM09ADATA} />
      </div>
    </DashboardContent>
  );
}