'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form13NewEditForm  from '../form13-new-edit-form';

type Props = {
  unitId: string;
}

export function Form13CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 13 - DEFAULT NOTICE"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 13' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form13NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
