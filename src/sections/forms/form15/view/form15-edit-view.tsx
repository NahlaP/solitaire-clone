'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM15DATA from "@units/GF-09/FORM15.json"

import Form15NewEditForm from '../form15-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm15 } from 'src/types/forms/form15';

type Props = {
  unitId: string;
  data: IForm15
}

export function Form15EditView({ unitId, data }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 15":
            "FORM 15 - ARCHITECTURAL INSPECTION REPORT"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form 15' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form15NewEditForm unitNo={unitId} currentForm15={data} />
      </div>
    </DashboardContent>
  );
}