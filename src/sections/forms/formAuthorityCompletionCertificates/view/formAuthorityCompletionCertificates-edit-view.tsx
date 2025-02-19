'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from "@units/GF-09/FORMAUTH.json";

import FormAuthorityCompletionCertificatesNewEditForm from 'src/sections/forms/formAuthorityCompletionCertificates/formAuthorityCompletionCertificates-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
};

export function AuthorityCompletionCertificatesEditView({ unitId }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Authority Completion Certificates Document List"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Authority Completion Certificates', href: paths.dashboard.tickets.root },
          { name: 'List' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={DATA.recordStatus === "APPROVED" && <Chip />}
      />

      <FormAuthorityCompletionCertificatesNewEditForm unitNo={unitId} />
    </DashboardContent>
  );
}
