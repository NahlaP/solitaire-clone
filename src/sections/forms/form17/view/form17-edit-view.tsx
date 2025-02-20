'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM17DATA from "@units/GF-09/FORM17.json";

import Form17NewEditForm from '../form17-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form17EditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading="FORM 17 - MEP FINAL SNAG LIST"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form 17' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={FORM17DATA.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '100px' }}>
        <Form17NewEditForm unitNo={unitId} currentForm17={FORM17DATA} />
      </div>
    </DashboardContent>
  );
}