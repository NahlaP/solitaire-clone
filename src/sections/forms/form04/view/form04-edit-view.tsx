'use client'

import { useState } from 'react';
import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import  Form04NewEditForm  from '../form04-new-edit-form';

import FORM04DATA from "@units/GF-09/FORM04.json";
import FORM04DATAV1 from "@units/GF-09/FORM04/FORM04_v1.json";
import FORM04DATAV2 from "@units/GF-09/FORM04/FORM04_v2.json";
import Chip from 'src/components/custom-chip/Chips';
import VersionList from 'src/components/version-list/version-list';
import { useSearchParams } from 'next/navigation';

type Props = {
  unitId: string;
}

export function Form04EditView ({unitId}: Props){

  
  const searchParams = useSearchParams();
  const [versionList, setVersionList] = useState(false);
  const version = searchParams.get('version');

  // return current form04 data
  const currentForm = version === "1" ? FORM04DATAV1 : version === "2" ? FORM04DATAV2 : FORM04DATA;
  

  return (
    <DashboardContent>
      <CustomBreadcrumbs  
        heading="FORM 04 - CONCEPT DESIGN SUBMISSION LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 04' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={<Chip type={currentForm.recordStatus === "APPROVED" ? "success":"error"} message={currentForm.recordStatus} />}
      />
      <VersionList isOpen={versionList} setIsOpen={setVersionList} />

        <Form04NewEditForm unitNo={unitId} currentForm04={currentForm}/>
    </DashboardContent>
  );
}
