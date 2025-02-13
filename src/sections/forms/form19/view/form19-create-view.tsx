'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form19NewEditForm  from '../form19-new-edit-form';

type Props = {
  unitId: string;
}

export function Form19CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 19 - PERMISSION TO TRADE"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 19' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form19NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
