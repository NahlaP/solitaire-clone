'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import FormKOMInviteNewEditForm from '../formKOM-invite-new-edit-form';

type Props = {
  unitId: string;
};

export function FormKOMInviteCreateView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Kick-Off Meeting Invite"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Kick-Off Meeting Invite', href: paths.dashboard.tickets.root },
          { name: 'List' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <FormKOMInviteNewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
