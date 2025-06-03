'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM17DATA from "@units/GF-09/FORM17.json";

import Form17NewEditForm from '../form17-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { Form16SchemaType } from 'src/types/forms/form16';

type Props = {
  unitId: string;
  data: Form16SchemaType
}

export function Form17EditView({ unitId, data }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 17":
            "FORM 17 - MEP FINAL SNAG LIST"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form 17' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form17NewEditForm unitNo={unitId} currentForm17={data} />
      </div>
    </DashboardContent>
  );
}