'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import Form07NewEditForm from '../form07-new-edit-form';

import FORM07DATA from "@units/GF-09/FORM07.json";
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
}

export function Form07EditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 07":
            "FORM 07 - TVR"
          }
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 07' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={FORM07DATA?.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form07NewEditForm unitNo={unitId} currentForm07={FORM07DATA} />
      </div>
    </DashboardContent>
  );
}