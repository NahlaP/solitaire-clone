'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from '@units/GF-09/FORMHGI.json';

import FormHGINewEditForm from '../formHGI-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';
import { IFormHGI } from 'src/types/forms/formHGI';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
  data: IFormHGI;
};

export function FormHGIEditView({ unitId, data }: Props) {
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
          heading={isMobile ? 'HOARDING GRAPHICS INSTALLATION' : 'HOARDING GRAPHICS INSTALLATION'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Hoarding Graphics Installation' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormHGINewEditForm unitNo={unitId} currentFormHGI={data} />
      </div>
    </DashboardContent>
  );
}
