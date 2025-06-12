'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import Form02NewEditForm from '../form02-new-edit-form';

import FORM02DATA from '@units/GF-09/FORM02.json';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm02 } from 'src/types/forms/form02';
import { IForm02B } from 'src/types/forms/form02B';
import { IForm02C } from 'src/types/forms/form02C';

type Props = {
  unitId: string;
  data: IForm02C;
};

export function Form02CEditView({ unitId, data }: Props) {
  const isMobile = useIsMobile();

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
          heading={
            isMobile ? 'FORM 02' : 'FORM 02- TAR, DESIGNER & CONTRACTOR APPOINTMENT APPROVAL'
          }
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'New Form 02' }]}
          sx={{ mb: { xs: 0, md: 2 } }}
          action={data.statusId === 2 && <Chip type={'success'} message={'APPROVED'} />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form02NewEditForm unitId={unitId} currentForm02={data} />
      </div>
    </DashboardContent>
  );
}
