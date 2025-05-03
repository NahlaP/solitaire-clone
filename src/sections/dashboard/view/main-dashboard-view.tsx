'use client';

import Grid from '@mui/material/Unstable_Grid2';
import { Box, Card, CardContent, CardHeader, Container } from '@mui/material';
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
import { useEffect, useRef, useState } from 'react';
import useIsMobile from 'src/hooks/use-mobile';

import DashboardHeader from '../dashboardHeader';
import UnitInfo from '../unit-info';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { paths } from 'src/routes/paths';
import { IPostPtlf } from 'src/types/ptlf';
import { useRouter } from 'next/navigation';

export default function MainDashboardView({
  data
}: {
  data: IPostPtlf
}) {
  const router = useRouter();
  const isMobile = useIsMobile();
  const flowDialog = useBoolean();
  const processRef = useRef<HTMLDivElement | null>(null);
  const [currentForm, setCurrentForm] = useState<{
    id: number;
    title: string;
    status: "done" | "in-progress" | "not-started";
  }[]>([
    {
      id: 1,
      title: 'PLTF',
      status: 'done'
    },
    {
      id: 2,
      title: 'Kick off Meeting Invite',
      status: 'not-started'
    }
  ]);

  return (
    <>
      <div style={{ position: 'sticky', top: '64px', zIndex: 1, backgroundColor: 'rgba(255,255,255,1)', backdropFilter: 'blur(2px)' }}>
        <Container>
          <CustomBreadcrumbs
            heading={
              `${data.shopName} - (#${data.unitNumber})`
            }
            links={[
              { name: 'Dashboard', href: "/dashboard" },
              { name: 'TORY BURCH (#GF-09)' },
              
            ]}
            sx={{ mb: { xs: 3, md: 3 } }}
          />
        </Container>
      </div>
      <DashboardContent>
        <Grid container spacing={3} disableEqualOverflow>
          <Grid xs={12} md={6}>
            <UnitInfo
              unitDetails={{
                development: data.shopName,
                unitNumber: data.unitNumber,
                unitCategory: data.categoryName,
                unitArea: data.unitNumber,
                unitFloor: data.floor,
                unitZone: data.zone,
                subCategory: data.subcategoryName
              }}
             />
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
            <Card style={{ height: '75vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <CardHeader
                title="Substitute Flow"
                sx={{ pb: 2, mb: 1, backgroundColor: "rgba(0,0,0,0.05)" }}
              />
              <CardContent>
                <Grid container spacing={2}>
                  {currentForm.map((form) => (
                    <Grid xs={12} sm={6} md={4} key={form.id}>
                      <Card
                        sx={{
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          p: 2,
                          backgroundColor:
                            form.status === 'done'
                              ? 'rgba(76, 175, 80, 0.1)' // Green for "done"
                              : form.status === 'in-progress'
                              ? 'rgba(255, 193, 7, 0.1)' // Yellow for "in-progress"
                              : 'rgba(128, 128, 128, 0.1)', // Grey for "not-started"
                          cursor: 'pointer',
                          transition: 'transform 0.2s, box-shadow 0.2s',
                          '&:hover': {
                            transform: 'scale(1.05)',
                            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.2)',
                          },
                        }}
                        onClick={() => {
                          router.push(
                            `/forms/${
                              form.id === 1
                                ? 'form01'
                                : form.id === 2
                                ? 'formKOMInvite'
                                : 'form02'
                            }/${encodeURIComponent(data.unitId)}/${
                              form.status === 'not-started' ? 'create' : 'edit'
                            }`
                          );
                        }}
                      >
                        <Typography variant="h6" gutterBottom>
                          {form.title}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          Status: {form.status.replace('-', ' ')}
                        </Typography>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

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
