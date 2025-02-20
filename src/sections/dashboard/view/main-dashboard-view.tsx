'use client';

import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';

import { DashboardContent } from 'src/layouts/dashboard';

import UnitListWidget from 'src/sections/dashboard/unit-list-widget';
import TaskListWidget from 'src/sections/dashboard/task-list-widget';
import MilestoneWidget from 'src/sections/dashboard/milestone-widget';
import TicketListWidget from 'src/sections/dashboard/ticket-list-widget';
import NotesListWidget from 'src/sections/dashboard/notes-list-widget';
// import RddFlowWidget, { RddFlowDialog } from "src/sections/dashboard/rdd-flow-widget";
import RddFlowWidget, { RddFlowDialog } from 'src/sections/dashboard/rdd-flow-widget';

export default function MainDashboardView() {
  const flowDialog = useBoolean();

  return (
    <>
      <DashboardContent>
        <Grid container spacing={3} disableEqualOverflow>
          <Grid xs={12} md={4}>
            <UnitListWidget />
          </Grid>

          <Grid xs={12} md={4}>
            <TaskListWidget />
          </Grid>

          <Grid xs={12} md={4}>
            <NotesListWidget />
          </Grid>

          <Grid xs={12}>
            <MilestoneWidget />
          </Grid>

          <Grid xs={12}>
            <RddFlowWidget onFullScreen={flowDialog.onTrue} />
          </Grid>

          <Grid xs={12}>
            <TicketListWidget />
          </Grid>
        </Grid>
      </DashboardContent>
      <RddFlowDialog open={flowDialog.value} onClose={flowDialog.onFalse} />
    </>
  );
}
