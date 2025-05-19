'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import Form09NewEditForm from '../form09-new-edit-form';

import FORM09DATA from "@units/GF-09/FORM09.json";
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { IForm09 } from 'src/types/forms/form09';

type Props = {
  unitId: string;
  data: IForm09;
}

export function Form09EditView({ unitId, data }: Props) { 

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 09":
            "FORM 09 - UNIT HANDOVER CHECKLIST RECORD"}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'New Form 09' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form09NewEditForm unitNo={unitId} currentForm09={data} />
      </div>
    </DashboardContent>
  );
}