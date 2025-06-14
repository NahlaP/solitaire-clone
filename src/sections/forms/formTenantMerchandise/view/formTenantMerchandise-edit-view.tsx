'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormTenantMerchandiseNewEditForm from 'src/sections/forms/formTenantMerchandise/formTenantMerchandise-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { TenantMerchandiseSchemaType } from 'src/types/forms/formTenantMerchandise';

type Props = {
  unitId: string;
  data: TenantMerchandiseSchemaType;
};

export function TenantMerchandiseEditView({ unitId, data }: Props) {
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
          heading={isMobile ? '' : 'Tenant Merchandise List'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Tenant Merchandise', href: paths.dashboard.tickets.root },
            { name: 'List' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormTenantMerchandiseNewEditForm unitNo={unitId} currentFormTenantMerchandise={data} />
      </div>
    </DashboardContent>
  );
}
