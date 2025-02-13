'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form21NewEditForm  from '../form21-new-edit-form';

type Props = {
  unitId: string;
}

export function Form21CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 21 - FIT-OUT DEPOSIT CLEARANCE FORM"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 21' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form21NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
