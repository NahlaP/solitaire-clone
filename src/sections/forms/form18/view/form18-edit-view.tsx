'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM18DATA from "@units/GF-09/FORM18.json"

import  Form18NewEditForm  from '../form18-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';


type Props = {
  unitId: string;
}

export function Form18EditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 18 - CLOSE-OUT DOCUMENTS LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 18' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM18DATA.recordStatus === "APPROVED" && <Chip />}
      />

        <Form18NewEditForm unitNo={unitId} currentForm18={FORM18DATA}/>
    </DashboardContent>
  );
}
