'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";

import Form03NewEditForm from '../form03-new-edit-form';

import FORM03DATA from "@units/GF-09/FORM03.json";
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

type Props = {
  unitId: string;
}

export function Form03EditView({ unitId }: Props) {

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>
        <CustomBreadcrumbs
          heading={
            isMobile ?
            "FORM 03":
            "FORM 03- TENANT'S FIT-OUT PROGRAMME MILESTONE"
          }
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Form 03' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
          action={FORM03DATA?.recordStatus === "APPROVED" && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form03NewEditForm unitNo={unitId} currentForm03={FORM03DATA} />
      </div>
    </DashboardContent>
  );
}
