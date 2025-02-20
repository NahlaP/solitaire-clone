'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form03NewEditForm  from '../form03-new-edit-form';

import FORM03DATA from  "@units/GF-09/FORM03.json";
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form03EditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 03- TENANT'S FIT-OUT PROGRAMME MILESTONE"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Form 03' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM03DATA?.recordStatus === "APPROVED" && <Chip />}
      />

        <Form03NewEditForm unitNo={unitId} currentForm03={FORM03DATA}/>
    </DashboardContent>
  );
}
