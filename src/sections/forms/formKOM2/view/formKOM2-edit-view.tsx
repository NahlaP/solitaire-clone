'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FORMKOM2DATA from '@units/GF-09/FORMKOM2.json';

import FormKOM2NewEditForm from '../formKOM2-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { IFormKOM2 } from 'src/types/forms/formKOM2';

type Props = {
  unitId: string;
  data: IFormKOM2;
};

export function FormKOM2EditView({ unitId, data }: Props) {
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
          heading={isMobile ? 'KICK-OFF ACKNOWLEDGEMENT' : 'KICK-OFF ACKNOWLEDGEMENT'}
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'KOK' }]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormKOM2NewEditForm unitNo={unitId} currentFormKOM2={data} />
      </div>
    </DashboardContent>
  );
}
