'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import  Form01NewEditForm  from '../form01-new-edit-form';
import { IForm01 } from 'src/types/forms/form01';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { IPostPtlf } from 'src/types/ptlf';

type Props = {
  unitId: string;
  currentForm01?: IPostPtlf| undefined;
}

export function Form01EditView ({unitId, currentForm01}: Props){

  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(2px)' }}>

      <CustomBreadcrumbs
        heading={
          isMobile ? 
          "FORM 01":
          "FORM 01 - PROPOSAL TO LEASE FORM"
        }
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 01' },
        ]}
        sx={{ mb: { xs: 3, md: 3 } }}
        action={currentForm01?.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <Form01NewEditForm unitId={ unitId } currentForm01={currentForm01} />
      </div>
    </DashboardContent>
  );
}
