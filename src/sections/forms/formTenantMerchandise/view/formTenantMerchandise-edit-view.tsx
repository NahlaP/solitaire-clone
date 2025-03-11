'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormTenantMerchandiseNewEditForm from 'src/sections/forms/formTenantMerchandise/formTenantMerchandise-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
};

export function TenantMerchandiseEditView({ unitId }: Props) {

  const isMobile = useIsMobile();
  
  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "":
            "Tenant Merchandise List"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Tenant Merchandise', href: paths.dashboard.tickets.root },
            { name: 'List' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={<Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormTenantMerchandiseNewEditForm unitNo={unitId} />
      </div>
    </DashboardContent>
  );
}