'use client';

import Grid from '@mui/material/Unstable_Grid2';
import { Box } from '@mui/material';
import { Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { DashboardContent } from 'src/layouts/dashboard';

import UnitListWidget from 'src/sections/dashboard/unit-list-widget';
import TaskListWidget from 'src/sections/dashboard/task-list-widget';
import MilestoneWidget from 'src/sections/dashboard/milestone-widget';
import TicketListWidget from 'src/sections/dashboard/ticket-list-widget';
import NotesListWidget from 'src/sections/dashboard/notes-list-widget';
// import RddFlowWidget, { RddFlowDialog } from "src/sections/dashboard/rdd-flow-widget";
import RddFlowWidget, { RddFlowDialog } from 'src/sections/dashboard/rdd-flow-widget';
import { Button } from '@mui/material';
import { useRef } from 'react';
import useIsMobile from 'src/hooks/use-mobile';

import DashboardHeader from '../dashboardHeader';
import UnitInfo from '../unit-info';

export default function MainDashboardView() {
  const isMobile = useIsMobile();
  const flowDialog = useBoolean();
  const processRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <DashboardContent>
        <DashboardHeader />
        <Grid container spacing={3} disableEqualOverflow>
          <Grid xs={12} md={6}>
            <UnitInfo />
          </Grid>

          <Grid xs={12} md={6}>
            <TaskListWidget />
          </Grid>

          {/* <Grid xs={12}>
            <NotesListWidget />
          </Grid> */}

          <Grid xs={12}>
            <MilestoneWidget />
          </Grid>

          <Grid xs={12} ref={processRef}>
            <RddFlowWidget onFullScreen={flowDialog.onTrue} />
          </Grid>

          <Grid xs={12}>
            <TicketListWidget />
          </Grid>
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
