'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import Form08NewEditForm from '../form08-new-edit-form';

import FORM08DATA from "@units/GF-09/FORM08.json";
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form08EditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading="FORM 08 - UNIT HANDOVER CHECKLIST RECORD"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 08' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={FORM08DATA?.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '100px' }}>
        <Form08NewEditForm unitNo={unitId} currentForm08={FORM08DATA} />
      </div>
    </DashboardContent>
  );
}