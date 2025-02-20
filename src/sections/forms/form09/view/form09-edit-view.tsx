'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import Form09NewEditForm from '../form09-new-edit-form';

import FORM09DATA from "@units/GF-09/FORM09.json";
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form09EditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading="FORM 09 - UNIT HANDOVER CHECKLIST RECORD"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 09' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={FORM09DATA?.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '100px' }}>
        <Form09NewEditForm unitNo={unitId} currentForm09={FORM09DATA} />
      </div>
    </DashboardContent>
  );
}