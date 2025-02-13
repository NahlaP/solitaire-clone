'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form09BNewEditForm  from '../form09B-new-edit-form';

type Props = {
  unitId: string;
}

export function Form09BCreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 09B - SITE MOBILIZATION RECORD"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 09B' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form09BNewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
