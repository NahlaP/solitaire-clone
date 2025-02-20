'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import Form02NewEditForm from '../form02-new-edit-form';

import FORM02DATA from "@units/GF-09/FORM02.json";
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form02EditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading="FORM 02- TAR, DESIGNER & CONTRACTOR APPOINTMENT APPROVAL"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 02' },
          ]}
          sx={{ mb: { xs: 0, md: 2 } }}
        />
      </div>
      <div style={{ marginTop: '100px' }}>
        <Form02NewEditForm unitId={unitId} currentForm02={FORM02DATA} />
      </div>
    </DashboardContent>
  );
}