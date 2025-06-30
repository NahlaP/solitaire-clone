'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import DATA from '@units/GF-09/FORMCIVNOC.json';

import FormCivilDefenseNewEditForm from '../formCivilDefence-new-edit-form';
import useIsMobile from 'src/hooks/use-mobile';
import { IFormCivilDefenseNOC } from 'src/types/forms/formCivilDefenseNOC';
import Chip from 'src/components/custom-chip/Chips';

type Props = {
  unitId: string;
  data: IFormCivilDefenseNOC;
};

export function FormCivilDefenseEditView({ unitId, data }: Props) {
  const isMobile = useIsMobile();

  return (
    <DashboardContent>
      <div
        style={{
          position: 'sticky',
          top: '64px',
          zIndex: 1,
          backgroundColor: '#F5F3E9',
          backdropFilter: 'blur(2px)',
        }}
      >
        <CustomBreadcrumbs
          heading={isMobile ? '' : 'Civil Defense Form NOC'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Civil Defense Form NOC' },
          ]}
          sx={{ mb: { xs: 3, md: 3 } }}
          action={data.statusId === 2 && <Chip />}
        />
      </div>
      <div style={{ marginTop: '16px' }}>
        <FormCivilDefenseNewEditForm unitNo={unitId} currentFormCivilDefenseNOC={data} />
      </div>
    </DashboardContent>
  );
}
