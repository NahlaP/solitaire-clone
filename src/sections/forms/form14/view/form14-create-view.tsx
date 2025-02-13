'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form14NewEditForm  from '../form14-new-edit-form';

type Props = {
  unitId: string;
}

export function Form14CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 14 - MEP INSPECTION REPORT"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 14' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form14NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
