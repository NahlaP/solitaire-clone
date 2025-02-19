'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form09NewEditForm  from '../form09-new-edit-form';

import FORM09DATA from "@units/GF-09/FORM09.json";
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
}

export function Form09EditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 09 - PRE-MOBILIZATION  REQUIREMENTS LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 09' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM09DATA?.recordStatus === "APPROVED" && <Chip />}
      />

        <Form09NewEditForm unitNo={unitId} currentForm09={FORM09DATA}/>
    </DashboardContent>
  );
}
