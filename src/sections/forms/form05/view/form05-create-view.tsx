'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form05NewEditForm  from '../form05-new-edit-form';


type Props = {
  unitId: string;
}

export function Form05CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 5 - ARCHITECTURAL DETAIL DESIGN SUBMISSION LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 05' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form05NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
