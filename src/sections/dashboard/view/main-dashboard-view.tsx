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
import { toast } from 'sonner';
import awsAxios from 'src/utils/aws-axios';
import { UNITAPI } from 'src/types/official/unit';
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
  const [currentForm, setCurrentForm] = useState<
    {
      id: number;
      title: string;
      status: string;
    }[]
  >([]);
  const [formsLoading, setFormsLoading] = useState(false);
  const { user } = useAuthContext();

  useEffect(() => {
    router.refresh();
  }, []);

  // fetch current listing for form
  useEffect(() => {
    // fetch all forms to display
    const fetchForms = async () => {
      setFormsLoading(true);
      try {
        let controlFlow = true;
        let formNumber = 1;
        let currentProcess: typeof currentForm = [];

        while (controlFlow) {
          formNumber++;

          const formData = (await getFormInformation(
            encodeURIComponent(data.unitId),
            formNumber
          )) as IResponseForm | null;

          console.log(formData);

          if (!formData) {
            controlFlow = false;
            break;
          }

          currentProcess = [
            ...currentProcess,
            {
              id: formNumber,
              title: FORMFLOW[formNumber.toString()].title,
              status: STATUSNAMES[(formData.statusId.toString() as IStatusNames) || '0'],
            },
          ];
        }

        // find max form id in currentProcess
        const maxFormId =
          currentProcess.length === 0 ? 1 : Math.max(...currentProcess.map((form) => form.id));

        setCurrentForm(() => [
          {
            id: 1,
            title: 'PTLF',
            status: STATUSNAMES['2'],
          },
          ...currentProcess,
          ...(maxFormId + 1 <= 31
            ? [
                {
                  id: maxFormId + 1,
                  title: FORMFLOW[(maxFormId + 1).toString()].title,
                  status: STATUSNAMES['7'],
                },
              ]
            : []),
        ]);

        // const { data:res } =  await awsAxios.get(
        //   `/forms/unit/${encodeURIComponent(data.unitId)}`,
        // );

        // const response = res as IBaseForm[];

        // /**
        //  * THIS CURRENTLY ONLY SUPPORTS 3 FORMS
        //  * PTLF - 1
        //  * KOM Invite - 2
        //  * Tenant Project Team Nomination - 3
        //  * TODO - Create enum to display form names of all forms
        //  */

        // const forms = response.map((form) => {
        //   return {
        //     // TODO - Create enum to display form names
        //     id: form.formId,
        //     title: form.formId === 1 ? "PTLF" : form.formId === 2 ? "KOM Invite" : "Tenant Project Team Nomination",
        //     status: form.statusId === 0 ? "in-progress" : typeof form.statusId === "number" && form.statusId >= 1 ? "done" : "not-started" as "done" | "in-progress" | "not-started"
        //   };
        // });

        // // find the max form id
        // const maxFormId = Math.max(...forms.map((form) => form.id));
        // setCurrentForm([...forms, {
        //   id: maxFormId + 1,
        //   title: maxFormId + 1 === 1 ? "PTLF" : maxFormId + 1 === 2 ? "KOM Invite" : "Tenant Project Team Nomination",
        //   status: "not-started"
        // }]);
      } catch (error) {
        console.error('Error fetching forms:', error);
        toast.error('Error fetching forms');
      }
      setFormsLoading(false);
    };

    if (!formsLoading) {
      // DEPRECATED FETCH FORMS
      // fetchForms();
    }
    // fetchForms();
  }, [data.unitId]);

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
            heading={`${data.shopName} - (#${data.unitNumber})`}
            links={[
              { name: 'Dashboard', href: '/dashboard' },
              { name: `${data.shopName} - (#${data.unitNumber})` },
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
                unitArea: data.unitNumber,
                unitFloor: data.floor,
                unitZone: data.zone,
                subCategory: data.subcategoryName,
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
              onFullScreen={flowDialog.onTrue}
              formStatuses={formStatuses}
              id={id}
              isOffline={data.isOffline}
            />
          </Grid>

          {/* <Grid xs={12}>
            <Card style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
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
                            form.status === 'AWC'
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
                          // router.push(
                          //   `/forms/${
                          //     form.id === 1
                          //       ? 'form01'
                          //       : form.id === 2
                          //       ? 'formKOMInvite'
                          //       : form.id === 3 ? 'form02':
                          //       "formKOM2"
                          //   }/${encodeURIComponent(data.unitId)}/${
                          //     form.status === 'not-started' ? 'create' : 'edit'
                          //   }`
                          // );
                          router.push(
                            FORMFLOW[form.id.toString()].link(
                              encodeURIComponent(data.unitId),
                              form.status !== "Not Started"
                            )
                          )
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
