'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import DATA from "@units/GF-09/FORM11.json";

import Form11NewEditForm from '../form11-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import { IForm11 } from 'src/types/forms/form11';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
}

export function Form11EditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 11":
            "FORM 11 - MEP 1ST FIX CEILING CLOSURE INSPECTION REPORT"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form 11' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={<Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form11NewEditForm unitNo={unitId} currentForm11={DATA as unknown as IForm11} />
      </div>
    </DashboardContent>
  );
}

