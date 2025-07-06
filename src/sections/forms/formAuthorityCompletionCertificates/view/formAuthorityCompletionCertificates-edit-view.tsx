'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FORMAUTHDATA from '@units/GF-09/FORMAUTH.json';

import Chip from 'src/components/custom-chip/Chips';
import FormAuthorityCompletionCertificatesNewEditForm from '../formAuthorityCompletionCertificates-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';
import { FormAuthorityCompletionCertificatesSchemaType } from 'src/types/forms/formAuthorityCompletionCertificates';
import { record } from 'zod';

type Props = {
  unitId: string;
  data: FormAuthorityCompletionCertificatesSchemaType;
};

export function AuthorityCompletionCertificatesEditView({ unitId, data }: Props) {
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
          heading={
            isMobile
              ? 'AUTHORITY COMPLETION CERTIFICATES'
              : 'AUTHORITY COMPLETION CERTIFICATES DOCUMENT LIST'
          }
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Authority Completion Certificates' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormAuthorityCompletionCertificatesNewEditForm
          unitNo={unitId}
          currentFormAuthorityCompletionCertificates={data}
        />
      </div>
    </DashboardContent>
  );
}
