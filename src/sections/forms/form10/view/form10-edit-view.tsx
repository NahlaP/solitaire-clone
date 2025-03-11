'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import Form10NewEditForm from '../form10-new-edit-form';

import FORM10DATA from "@units/GF-09/FORM10.json";
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
}

export function Form10EditView({ unitId }: Props) {
  
  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 10":
            "FORM 10 - WORK INSPECTION REQUEST"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form 10' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={FORM10DATA?.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form10NewEditForm unitNo={unitId} currentForm10={FORM10DATA} />
      </div>
    </DashboardContent>
  );
}