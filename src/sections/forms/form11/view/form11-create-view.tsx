'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form11NewEditForm  from '../form11-new-edit-form';

type Props = {
  unitId: string;
}

export function Form11CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 11 - MEP 1ST FIX CEILING CLOSURE INSPECTION REPORT"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 11' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form11NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
