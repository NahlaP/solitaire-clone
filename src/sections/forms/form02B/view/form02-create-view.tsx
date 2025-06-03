'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import  Form02ANewEditForm  from '../form02-new-edit-form';

type Props = {
  unitId: string;
}

export function Form02BCreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="FORM 02- TAR, DESIGNER & CONTRACTOR APPOINTMENT APPROVAL"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 02' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form02ANewEditForm unitId={ unitId }/>
    </DashboardContent>
  );
}