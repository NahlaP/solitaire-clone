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
        heading="KICK-OFF MEETING INVITE"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Kick-Off Meeting Invite' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <FormKOMInviteNewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
