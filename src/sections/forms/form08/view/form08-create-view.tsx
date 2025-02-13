'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form08NewEditForm  from '../form08-new-edit-form';

type Props = {
  unitId: string;
}

export function Form08CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 08 - UNIT HANDOVER CHECKLIST RECORD"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 08' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form08NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
