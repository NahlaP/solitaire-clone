'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormAuthorityCompletionCertificatesNewEditForm from 'src/sections/forms/formAuthorityCompletionCertificates/formAuthorityCompletionCertificates-new-edit-form';

type Props = {
  unitId: string;
};

export function AuthorityCompletionCertificatesCreateView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="AUTHORITY COMPLETION CERTIFICATES DOCUMENT LIST"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Authority Completion Certificates' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormAuthorityCompletionCertificatesNewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
