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
import VersionList, { IVersionList } from 'src/components/version-list/version-list';
import { useSearchParams } from 'next/navigation';

type Props = {
  unitId: string;
}

const versions:IVersionList[] = [
  { version: 'Version 1', submitted: '12/12/2021', reviewed:"12/13/2021", status: 'rejected', link: "/forms/form04/GF09/edit?version=2" },
  { version: 'Version 2', submitted: '01/15/2022', reviewed:"01/16/2021", status: 'rejected', link: "/forms/form04/GF09/edit?version=1" },
  { version: 'Version 3', submitted: '03/10/2022', reviewed:"01/16/2021", status: 'approved', link: "/forms/form04/GF09/edit" },
];

export function Form04EditView ({unitId}: Props){

  
  const searchParams = useSearchParams();
  const [versionList, setVersionList] = useState(false);
  const version = searchParams.get('version');

  // return current form04 data
  const currentForm = version === "1" ? FORM04DATAV1 : version === "2" ? FORM04DATAV2 : FORM04DATA;
  

  return (
    <DashboardContent>
      <div style={{ position: 'fixed', top: '64px', width: '100%', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs  
          heading="FORM 04 - CONCEPT DESIGN SUBMISSION LIST"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 04' },
          ]}
          sx={{ mb: { xs: 0, md: 2 } }}
          action={<Chip type={currentForm.recordStatus === "APPROVED" ? "success":"error"} message={currentForm.recordStatus} />}
        />
        <VersionList isOpen={versionList} setIsOpen={setVersionList} data={versions} />
      </div>
      <div style={{ marginTop: '130px' }}>
      <Form04NewEditForm unitNo={unitId} currentForm04={currentForm}/>
      </div>
    </DashboardContent>
  );
}
