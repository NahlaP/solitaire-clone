'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormTenantMerchandiseNewEditForm from 'src/sections/forms/formTenantMerchandise/formTenantMerchandise-new-edit-form';

type Props = {
  unitId: string;
};

export function TenantMerchandiseCreateView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Tenant Merchandise List"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Tenant Merchandise', href: paths.dashboard.tickets.root },
          { name: 'List' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormTenantMerchandiseNewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
