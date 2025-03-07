'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM18DATA from "@units/GF-09/FORM18.json"

import Form18NewEditForm from '../form18-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
}

export function Form18EditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 18":
            "FORM 18 - CLOSE-OUT DOCUMENTS LIST"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 18' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={FORM18DATA.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form18NewEditForm unitNo={unitId} currentForm18={FORM18DATA} />
      </div>
    </DashboardContent>
  );
}