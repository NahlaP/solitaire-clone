'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import Form05NewEditForm from '../form05-new-edit-form';

import FORM05DATAV0 from '@units/GF-09/FORM05/FORM05_v0.json';
import FORM05DATAV1 from '@units/GF-09/FORM05/FORM05_v1.json';

import Chip from 'src/components/custom-chip/Chips';
import VersionList, { IVersionList } from 'src/components/version-list/version-list';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm05 } from 'src/types/forms/form05-combined';
import { Alert, Card } from '@mui/material';

const versions: IVersionList[] = [
  {
    version: 'RR1',
    submitted: '01/15/2022',
    reviewed: '01/16/2021',
    status: 'REJECTED',
    link: '/forms/form05/GF09/edit?version=1',
  },
  {
    version: 'AWC',
    submitted: '03/10/2022',
    reviewed: '01/16/2021',
    status: 'APPROVED',
    link: '/forms/form05/GF09/edit',
  },
];

type Props = {
  unitId: string;
  data: IForm05;
};

export function Form05EditView({ unitId, data }: Props) {
  const isMobile = useIsMobile();

  const searchParams = useSearchParams();
  const version = searchParams.get('version');
  const [versionSheet, setVersionSheet] = useState<boolean>(false);

  const currentForm05 = version === '1' ? FORM05DATAV1 : FORM05DATAV0;

  return (
    <DashboardContent>
      <div
        style={{
          position: 'sticky',
          top: '64px',
          zIndex: 1,
          backgroundColor: '#F5F3E9',
          backdropFilter: 'blur(2px)',
        }}
      >
        <CustomBreadcrumbs
          heading={isMobile ? 'FORM 05' : 'FORM 5 - ARCHITECTURAL DETAIL DESIGN SUBMISSION LIST'}
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'New Form 05' }]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={
            data.statusId === 2 && (
              <Chip
                type={currentForm05.recordStatus === 'APPROVED' ? 'success' : 'error'}
                message={currentForm05.recordStatus || 'GABG'}
              />
            )
          }
        />
        {/* <VersionList
          isOpen={versionSheet}
          setIsOpen={setVersionSheet}
          data={versions}
        /> */}
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form05NewEditForm unitNo={unitId} currentForm05={data} />
      </div>
    </DashboardContent>
  );
}
