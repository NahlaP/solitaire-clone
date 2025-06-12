'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import Form06NewEditForm from '../form06-new-edit-form';

import FORM06VO from '@units/GF-09/FORM06/FORM06_v0.json';
import FORM06V1 from '@units/GF-09/FORM06/FORM06_v1.json';

import Chip from 'src/components/custom-chip/Chips';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import VersionList, { IVersionList } from 'src/components/version-list/version-list';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm06 } from 'src/types/forms/form06';

const versions: IVersionList[] = [
  {
    version: 'RR1',
    submitted: '01/15/2022',
    reviewed: '01/16/2021',
    status: 'REJECTED',
    link: '/forms/form06/GF09/edit?version=1',
  },
  {
    version: 'AWC',
    submitted: '03/10/2022',
    reviewed: '01/16/2021',
    status: 'APPROVED',
    link: '/forms/form06/GF09/edit',
  },
];

type Props = {
  unitId: string;
  data: IForm06;
};

export function Form06EditView({ unitId, data }: Props) {
  const isMobile = useIsMobile();

  const searchParams = useSearchParams();
  const version = searchParams.get('version');
  const [versionSheet, setVersionSheet] = useState<boolean>(false);

  const currentForm06 = version === '1' ? FORM06V1 : FORM06VO;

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
          heading={isMobile ? 'FORM 06' : 'FORM 06 - MEP DETAIL DESIGN SUBMISSION LIST'}
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'New Form 06' }]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={
            data.statusId === 2 && <Chip type={'success'} message={currentForm06.recordStatus} />
          }
        />
        {/* <VersionList
          isOpen={versionSheet}
          setIsOpen={setVersionSheet}
          data={versions}
        /> */}
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form06NewEditForm unitNo={unitId} currentForm06={data} />
      </div>
    </DashboardContent>
  );
}
