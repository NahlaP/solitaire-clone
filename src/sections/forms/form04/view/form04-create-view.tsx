'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form04NewEditForm  from '../form04-new-edit-form';

type Props = {
  unitId: string;
}

export function Form04CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 04 - CONCEPT DESIGN SUBMISSION LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 04' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form04NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
