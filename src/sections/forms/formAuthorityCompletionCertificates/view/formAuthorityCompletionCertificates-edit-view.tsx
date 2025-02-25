'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORMAUTHDATA from "@units/GF-09/FORMAUTH.json"


import Chip from 'src/components/custom-chip/Chips';
import FormAuthorityCompletionCertificatesNewEditForm from '../formAuthorityCompletionCertificates-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
}

export function AuthorityCompletionCertificatesEditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "":
            "Authority Completion Certificates Document List"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Authority Completion Certificates', href: paths.dashboard.tickets.root },
            { name: 'List' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={FORMAUTHDATA.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormAuthorityCompletionCertificatesNewEditForm unitNo={unitId} currentFormAuthorityCompletionCertificates={FORMAUTHDATA} />
      </div>
    </DashboardContent>
  );
}