'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import FORMINVITEDATA from '@units/GF-09/FORMKOMInvite.json';
import FormKOMInviteNewEditForm from '../formKOM-invite-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';
import { IFormKOMInvite } from 'src/types/forms/formKOM-invite';

type Props = {
  unitId: string;
  data: IFormKOMInvite;
};

export function FormKOMInviteEditView({ unitId, data }: Props) {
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
          heading={isMobile ? '' : 'KOM Invite'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'KOM Invite', href: paths.dashboard.tickets.root },
            { name: 'List' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormKOMInviteNewEditForm unitNo={unitId} currentFormMaterialSample={data} />
      </div>
    </DashboardContent>
  );
}
