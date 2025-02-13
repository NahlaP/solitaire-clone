'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form12NewEditForm  from '../form12-new-edit-form';

type Props = {
  unitId: string;
}

export function Form12CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 12 - SERVICE CONNECTION/ENERGIZATION REQUEST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 12' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form12NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
