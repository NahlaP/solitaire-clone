'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import  Form01NewEditForm  from '../form01-new-edit-form';

type Props = {
  unitId: string;
}

export function Form01CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="FORM 01- PROPOSAL TO LEASE FORM"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 01' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form01NewEditForm unitId={ unitId }/>
    </DashboardContent>
  );
}
