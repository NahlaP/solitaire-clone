'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import Form08NewEditForm from '../form08-new-edit-form';

import FORM08DATA from "@units/GF-09/FORM08.json";
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
}

export function Form08EditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 08":
            "FORM 08 - UNIT HANDOVER CHECKLIST RECORD"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 08' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={FORM08DATA?.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form08NewEditForm unitNo={unitId} currentForm08={FORM08DATA} />
      </div>
    </DashboardContent>
  );
}