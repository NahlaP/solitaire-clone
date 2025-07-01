'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import Form07NewEditForm from '../form07-new-edit-form';

import FORM07DATA from '@units/GF-09/FORM07.json';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm07 } from 'src/types/forms/form07';

type Props = {
  unitId: string;
  data: IForm07;
};

export function Form07EditView({ unitId, data }: Props) {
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
          heading={isMobile ? 'FORM 07' : 'FORM 07 - TENANT VARIATION REQUEST'}
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'New Form 07' }]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form07NewEditForm unitNo={unitId} currentForm07={data} />
      </div>
    </DashboardContent>
  );
}
