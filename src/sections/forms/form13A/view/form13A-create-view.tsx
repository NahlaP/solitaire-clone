'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form13ANewEditForm  from '../form13A-new-edit-form';

type Props = {
  unitId: string;
}

export function Form13ACreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="FORM 13A - HSE VIOLATION PENALTY NOTICE"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 13A' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form13ANewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
