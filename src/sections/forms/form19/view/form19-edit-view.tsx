'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM19DATA from "@units/GF-09/FORM19.json"

import Form19NewEditForm from '../form19-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { Form19SchemaType } from 'src/types/forms/form19';

type Props = {
  unitId: string;
  data: Form19SchemaType
}

export function Form19EditView({ unitId, data }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 19":
            "FORM 19 - PERMISSION TO TRADE"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 19' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form19NewEditForm unitNo={unitId} currentForm19={data} />
      </div>
    </DashboardContent>
  );
}