'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form03NewEditForm  from '../form03-new-edit-form';

type Props = {
  unitId: string;
}

export function Form03CreateView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 03- TENANT'S FIT-OUT PROGRAMME MILESTONE"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 03' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

        <Form03NewEditForm unitNo={unitId}/>
    </DashboardContent>
  );
}
