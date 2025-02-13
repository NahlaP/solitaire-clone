'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form16NewEditForm  from '../form16-new-edit-form';

type Props = {
  unitId: string;
}

export function Form16CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 16 - ARCHITECTURAL FINAL SNAG LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 16' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form16NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
