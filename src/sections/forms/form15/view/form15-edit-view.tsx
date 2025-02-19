'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM15DATA from "@units/GF-09/FORM15.json"

import  Form15NewEditForm  from '../form15-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form15EditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 15 - ARCHITECTURAL INSPECTION REPORT"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Form 15' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM15DATA.recordStatus === "APPROVED" && <Chip />}
      />

        <Form15NewEditForm unitNo={unitId} currentForm15={FORM15DATA}/>
    </DashboardContent>
  );
}
