'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import  Form02NewEditForm  from '../form02-new-edit-form';

type Props = {
  unitId: string;
}

export function Form02CreateView ({unitId}: Props){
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

        <Form02NewEditForm unitId={ unitId }/>
    </DashboardContent>
  );
}