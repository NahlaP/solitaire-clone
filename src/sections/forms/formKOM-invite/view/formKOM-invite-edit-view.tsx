'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import FORMINVITEDATA from "@units/GF-09/FORMKOMInvite.json"
import FormKOMInviteNewEditForm from '../formKOM-invite-new-edit-form';


type Props = {
  unitId: string;
};

export function FormKOMInviteEditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="KOM Invite"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'KOM Invite', href: paths.dashboard.tickets.root },
          { name: 'List' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormKOMInviteNewEditForm unitNo={unitId} currentFormMaterialSample={FORMINVITEDATA} />
    </DashboardContent>
  );
}
