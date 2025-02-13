'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form09NewEditForm  from '../form09-new-edit-form';

type Props = {
  unitId: string;
}

export function Form09CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 09 - PRE-MOBILIZATION  REQUIREMENTS LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 09' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form09NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
