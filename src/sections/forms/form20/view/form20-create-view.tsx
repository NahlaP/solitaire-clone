'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form20NewEditForm  from '../form20-new-edit-form';

type Props = {
  unitId: string;
}

export function Form20CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 20 - FIT-OUT SUMMARY"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 20' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form20NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
