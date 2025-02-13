'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form18NewEditForm  from '../form18-new-edit-form';

type Props = {
  unitId: string;
}

export function Form18CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 18 - CLOSE-OUT DOCUMENTS LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 18' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form18NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
