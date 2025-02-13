'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form09ANewEditForm  from '../form09A-new-edit-form';

type Props = {
  unitId: string;
}

export function Form09ACreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="FORM 09A - SITE MOBILIZATION NOC NOTIFICATION"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 09A' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form09ANewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
