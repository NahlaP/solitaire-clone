'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import Form10NewEditForm from '../form10-new-edit-form';

import FORM10DATA from "@units/GF-09/FORM10.json";
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm10 } from 'src/types/forms/form10';

type Props = {
  unitId: string;
  data: IForm10
}

export function Form10EditView({ unitId, data }: Props) {
  
  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255)', backdropFilter: 'blur(2px)' }}>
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
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form10NewEditForm unitNo={unitId} currentForm10={data} />
      </div>
    </DashboardContent>
  );
}