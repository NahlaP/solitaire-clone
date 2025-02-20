'use client'

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import  Form01NewEditForm  from '../form01-new-edit-form';
import { IForm01 } from 'src/types/forms/form01';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
  currentForm01?: IForm01 | undefined;
}

export function Form01EditView ({unitId, currentForm01}: Props){
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="FORM 01- PROPOSAL TO LEASE FORM"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'New Form 01' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
        action={currentForm01?.recordStatus === "APPROVED" && <Chip />}
      />
        <Form01NewEditForm unitId={ unitId } currentForm01={currentForm01} />
    </DashboardContent>
  );
}
