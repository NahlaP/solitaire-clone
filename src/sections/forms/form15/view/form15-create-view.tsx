'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form15NewEditForm  from '../form15-new-edit-form';

type Props = {
  unitId: string;
}

export function Form15CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 15 - ARCHITECTURAL INSPECTION REPORT"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 15' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form15NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
