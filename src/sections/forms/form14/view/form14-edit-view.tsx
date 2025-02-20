'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM14DATA from "@units/GF-09/FORM014.json";

import  Form14NewEditForm  from '../form14-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form14EditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 14 - MEP INSPECTION REPORT"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Form 14' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM14DATA.recordStatus === "APPROVED" && <Chip />}
      />

        <Form14NewEditForm unitNo={unitId} currentForm14={FORM14DATA}/>
    </DashboardContent>
  );
}
