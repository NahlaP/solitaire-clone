'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM15DATA from "@units/GF-09/FORM15.json"

import Form15NewEditForm from '../form15-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form15EditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading="FORM 15 - ARCHITECTURAL INSPECTION REPORT"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form 15' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={FORM15DATA.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '100px' }}>
        <Form15NewEditForm unitNo={unitId} currentForm15={FORM15DATA} />
      </div>
    </DashboardContent>
  );
}