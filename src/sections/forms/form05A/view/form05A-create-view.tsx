'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form05ANewEditForm  from '../form05A-new-edit-form';

type Props = {
  unitId: string;
}

export function Form05ACreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 05A - ARCHITECTURAL MANDATORY DESIGN CHECKLIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 05A' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form05ANewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
