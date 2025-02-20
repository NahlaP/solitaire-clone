'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM09ADATA from "@units/GF-09/FORM09A.json";
import  Form09ANewEditForm  from '../form09A-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';


type Props = {
  unitId: string;
}

export function Form09AEditView ({unitId}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="FORM 09A - SITE MOBILIZATION NOC NOTIFICATION"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 09A' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={FORM09ADATA?.recordStatus === "APPROVED" && <Chip />}
      />

        <Form09ANewEditForm unitNo={unitId} currentForm09A={FORM09ADATA}/>
    </DashboardContent>
  );
}

