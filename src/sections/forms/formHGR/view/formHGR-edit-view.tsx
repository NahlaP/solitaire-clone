'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from '@units/GF-09/FORMHGR.json';

import FormHGRNewEditForm from '../formHGR-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';
import { FormHGRSchemaType } from 'src/types/forms/formHGR';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
  data: FormHGRSchemaType;
};

export function FormHGREditView({ unitId, data }: Props) {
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
          heading={isMobile ? 'HOARDING GRAPHICS REMOVAL' : 'HOARDING GRAPHICS REMOVAL'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Hoarding Graphics Removal' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormHGRNewEditForm unitNo={unitId} currentFormHGR={data} />
      </div>
    </DashboardContent>
  );
}
