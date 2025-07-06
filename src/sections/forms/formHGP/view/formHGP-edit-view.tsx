'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormHGPNewEditForm from '../formHGP-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';
import { IFormHGP } from 'src/types/forms/formHGP';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
  data: IFormHGP;
};

export function FormHGPEditView({ unitId, data }: Props) {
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
          heading={isMobile ? 'HOARDING GRAPHICS AND PAYMENT' : 'HOARDING GRAPHICS AND PAYMENT'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Hoarding Graphics and Payment' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip type="success" />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormHGPNewEditForm unitNo={unitId} currentFormHGP={data} />
      </div>
    </DashboardContent>
  );
}
