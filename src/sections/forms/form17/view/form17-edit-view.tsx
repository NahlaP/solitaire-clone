'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM17DATA from "@units/GF-09/FORM17.json";

import  Form17NewEditForm  from '../form17-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';


type Props = {
  unitId: string;
}

export function Form17EditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 17 - MEP FINAL SNAG LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Form 17' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM17DATA.recordStatus === "APPROVED" && <Chip />}
      />

        <Form17NewEditForm unitNo={unitId} currentForm17={FORM17DATA}/>
    </DashboardContent>
  );
}
