'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM16DATA from "@units/GF-09/FORM16.json";
import  Form16NewEditForm  from '../form16-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';


type Props = {
  unitId: string;
}

export function Form16EditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 16 - ARCHITECTURAL FINAL SNAG LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 16' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM16DATA.recordStatus === "APPROVED" && <Chip />}
      />

        <Form16NewEditForm unitNo={unitId} currentForm16={FORM16DATA}/>
    </DashboardContent>
  );
}
