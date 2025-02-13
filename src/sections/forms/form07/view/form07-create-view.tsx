'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form07NewEditForm  from '../form07-new-edit-form';

type Props = {
  unitId: string;
}

export function Form07CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 07 - TVR"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 07' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form07NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
