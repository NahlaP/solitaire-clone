'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM14DATA from "@units/GF-09/FORM014.json";

import Form14NewEditForm from '../form14-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form14EditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading="FORM 14 - MEP INSPECTION REPORT"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form 14' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={FORM14DATA.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '100px' }}>
        <Form14NewEditForm unitNo={unitId} currentForm14={FORM14DATA} />
      </div>
    </DashboardContent>
  );
}