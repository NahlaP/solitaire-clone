'use client';

import Grid from '@mui/material/Unstable_Grid2';
import { Box, Card, CardContent, CardHeader, Container } from '@mui/material';
import { Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { DashboardContent } from 'src/layouts/dashboard';

import UnitListWidget from 'src/sections/dashboard/unit-list-widget';
import TaskListWidget from 'src/sections/dashboard/task-list-widget';
import MilestoneWidget from 'src/sections/dashboard/milestone-widget';
import HistoricalDataWidget from 'src/sections/dashboard/historical-data/historical-data-widget';
import TicketListWidget from 'src/sections/dashboard/ticket-list-widget';
// import NotesListWidget from 'src/sections/dashboard/notes-list-widget';
// import RddFlowWidget, { RddFlowDialog } from "src/sections/dashboard/rdd-flow-widget";
import RddFlowWidget, { RddFlowDialog } from 'src/sections/dashboard/rdd-flow-widget';
import { Button } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import useIsMobile from 'src/hooks/use-mobile';

import DashboardHeader from '../dashboardHeader';
import UnitInfo from '../unit-info';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { paths } from 'src/routes/paths';
import { IPostPtlf } from 'src/types/ptlf';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import awsAxios from 'src/utils/aws-axios';
import { UNITAPI, IUnitList } from 'src/types/official/unit';
import { IBaseForm, IResponseForm } from 'src/types/base';
import { set, status } from 'nprogress';
import { getFormInformation } from 'src/lib/api';
import { cu } from '@fullcalendar/core/internal-common';
import { FORMFLOW, IStatusNames, STATUSNAMES } from 'src/types/forms/form-names';
import { idID } from '@mui/material/locale';
import { title } from 'process';
import { PtlfDashboard } from 'src/types/ptlf-dashboard';
import { useAuthContext } from 'src/auth/hooks';

export default function MainDashboardView({
  data,
  tasks,
  formStatuses,
  id,
  milestoneData,
}: {
  data: IPostPtlf;
  tasks: PtlfDashboard['tasksWidget']['tasks'];
  formStatuses: PtlfDashboard['rddFlowWidget'];
  milestoneData?: PtlfDashboard['milestoneWidget'];
  id: string;
}) {
  const router = useRouter();
  const isMobile = useIsMobile();
  const flowDialog = useBoolean();
  const processRef = useRef<HTMLDivElement | null>(null);
  const { user } = useAuthContext();
  const [unitArea, setUnitArea] = useState<number | null>(null);

  useEffect(() => {
    router.refresh();
  }, []);

  useEffect(() => {
    const fetchUnitArea = async () => {
      try {
        const { data: unitData } = await awsAxios.get(UNITAPI);
        const response = unitData as IUnitList[];

        if (Array.isArray(response) && response.length > 0) {
          const unit = response.find((item) => item.unitNumber === data.unitNumber);
          if (unit) {
            setUnitArea(unit.area);
          }
        }
      } catch (err) {
        console.error('Error fetching unit area:', err);
        setUnitArea(null);
      }
    };

    if (data.unitNumber) {
      fetchUnitArea();
    }
  }, [data.unitNumber]);

  return (
    <>
      <div
        style={{
          position: 'sticky',
          top: '64px',
          zIndex: 1,
          backgroundColor: '#F5F3E9',
          backdropFilter: 'blur(2px)',
        }}
      >
        <Container>
          <CustomBreadcrumbs
            heading={`${data.shopName}  (#${data.unitNumber})`}
            links={[
              { name: 'Dashboard', href: '/dashboard' },
              { name: `${data.shopName}  (#${data.unitNumber})` },
            ]}
            sx={{ mb: { xs: 3, md: 3 } }}
          />
        </Container>
      </div>
      <DashboardContent>
        <Grid container spacing={3} sx={{ height: '100%' }} disableEqualOverflow>
          <Grid xs={12} md={6} sx={{ height: '100%' }}>
            <UnitInfo
              unitDetails={{
                development: data.shopName,
                unitNumber: data.unitNumber,
                unitCategory: data.categoryName,
                unitArea: unitArea ? `${unitArea}` : 'N/A',
                unitFloor: data.floor,
                unitZone: data.zone,
                parentCompany: data.parentCompanyName || 'N/A',
                company: data.companyName || 'N/A',
                subCategory: data.subcategoryName,
                isOffline: data.isOffline || false,
              }}
            />
          </Grid>

          <Grid xs={12} md={6} sx={{ height: '100%' }}>
            <TaskListWidget
              tasks={tasks.filter((item) => item.assignedTo.includes(user?.role || ''))}
              unitId={id}
            />
          </Grid>

          {/* <Grid xs={12}>
            <NotesListWidget />
          </Grid> */}

          <Grid xs={12}>
            <MilestoneWidget dates={milestoneData} />
          </Grid>

          <Grid xs={12} ref={processRef}>
            <RddFlowWidget
              formStatuses={formStatuses}
              id={id}
              isOffline={data.isOffline || false}
            />
          </Grid>

          {/*<Grid xs={12}>
            <HistoricalDataWidget dates={milestoneData} unitId={id} />
          </Grid> */}

          {/* <Grid xs={12}>
            <TicketListWidget />
          </Grid> */}
        </Grid>
        {isMobile && (
          <Button
            variant="contained"
            sx={{ position: 'fixed', bottom: 32, right: 16 }}
            color="primary"
            onClick={() => processRef.current?.scrollIntoView({ behavior: 'smooth' })}
          >
            Proccess Chart
          </Button>
        )}
      </DashboardContent>
      <RddFlowDialog open={flowDialog.value} onClose={flowDialog.onFalse} />
    </>
  );
}
