'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form10NewEditForm  from '../form10-new-edit-form';

import FORM10DATA from "@units/GF-09/FORM10.json";
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form10EditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 10 - WORK INSPECTION REQUEST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Form 10' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM10DATA?.recordStatus === "APPROVED" && <Chip />}
      />

        <Form10NewEditForm unitNo={unitId} currentForm10={FORM10DATA} />
    </DashboardContent>
  );
}

