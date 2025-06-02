'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import FORM18DATA from "@units/GF-09/FORM18.json"

import Form18NewEditForm from '../form18-new-edit-form';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { Form18SchemaType } from 'src/types/forms/form18';

type Props = {
  unitId: string;
  data: Form18SchemaType
}

export function Form18EditView({ unitId, data }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255)', backdropFilter: 'blur(2px)' }}>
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
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form18NewEditForm unitNo={unitId} currentForm18={data} />
      </div>
    </DashboardContent>
  );
}