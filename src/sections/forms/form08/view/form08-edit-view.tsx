'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form08NewEditForm  from '../form08-new-edit-form';

import FORM08DATA from "@units/GF-09/FORM08.json";
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form08EditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 08 - UNIT HANDOVER CHECKLIST RECORD"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 08' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM08DATA?.recordStatus === "APPROVED" && <Chip />}
      />

        <Form08NewEditForm unitNo={unitId} currentForm08={FORM08DATA}/>
    </DashboardContent>
  );
}
