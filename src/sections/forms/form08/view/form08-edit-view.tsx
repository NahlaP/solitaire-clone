'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import Form08NewEditForm from '../form08-new-edit-form';

import FORM08DATA from "@units/GF-09/FORM08.json";
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm08 } from 'src/types/forms/form08';
import { dataGrid } from 'src/theme/core/components/mui-x-data-grid';

type Props = {
  unitId: string;
  data: IForm08
}

export function Form08EditView({ unitId, data }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255)', backdropFilter: 'blur(2px)' }}>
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
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form08NewEditForm unitNo={unitId} currentForm08={data} />
      </div>
    </DashboardContent>
  );
}