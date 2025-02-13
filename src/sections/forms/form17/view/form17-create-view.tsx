'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form17NewEditForm  from '../form17-new-edit-form';

type Props = {
  unitId: string;
}

export function Form17CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 17 - MEP FINAL SNAG LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 17' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form17NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
