'use client';

import { P } from '@fullcalendar/core/internal-common';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import useIsMobile from 'src/hooks/use-mobile';
import { DashboardContent } from 'src/layouts/dashboard';
import { paths } from 'src/routes/paths';
import { IForm13 } from 'src/types/forms/form13';
import Form13NewEditForm from '../form13-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';

interface Props {
  data: IForm13;
  unitId: string;
}

export function Form13EditView({ data, unitId }: Props) {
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
          heading={isMobile ? 'FORM 13' : 'FORM 13 - DEFAULT NOTICE'}
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Form 14' }]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form13NewEditForm unitNo={unitId} currentForm13={data} />
      </div>
    </DashboardContent>
  );
}
