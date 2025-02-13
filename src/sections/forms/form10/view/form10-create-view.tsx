'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form10NewEditForm  from '../form10-new-edit-form';

type Props = {
  unitId: string;
}

export function Form10CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 10 - WORK INSPECTION REQUEST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 10' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form10NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
