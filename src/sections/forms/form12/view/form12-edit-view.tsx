'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM12DATA from "@units/GF-09/FORM12.json";

import Form12NewEditForm from '../form12-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
}

export function Form12EditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 12":
            "FORM 12 - SERVICE CONNECTION/ENERGIZATION REQUEST"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form 12' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={FORM12DATA?.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form12NewEditForm unitNo={unitId} currentForm12={FORM12DATA} />
      </div>
    </DashboardContent>
  );
}