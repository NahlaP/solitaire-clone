import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import CardHeader from "@mui/material/CardHeader";

import { Label } from 'src/components/label';
import {Iconify} from "src/components/iconify";
import {Scrollbar} from "src/components/scrollbar";
import { Typography } from '@mui/material';
import useIsMobile from 'src/hooks/use-mobile';
import { PtlfDashboard } from 'src/types/ptlf-dashboard';
import { FORMFLOW } from 'src/types/forms/form-names';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const TASKS = [
    // {unit: 'GF#01', form: 'FORM#02', task: 'Submit Tar, Designer and Contractor Appointment Approval', status: 'new'},
    // {unit: 'GF#01', form: 'FORM#03', task: "Submit Tenant's Fit-Out Program Milestone", status: 'in-progress'},
    // {unit: 'GF#01', form: 'FORM#05', task: 'Submit ARCH Detail Design', status: 'due'},
    // {unit: 'GF#01', form: 'FORM#06', task: 'Submit MEP Detail Design', status: 'overdue'},
]

export default function TaskListWidget(props: {
  tasks: PtlfDashboard["tasksWidget"]["tasks"];
  unitId: string;
}){

    const isMobile = useIsMobile();

    const router = useRouter();

    const handleClick = (task: PtlfDashboard["tasksWidget"]["tasks"][number]) => {
      // find number and link
      const form = FORMFLOW[task.formId.toString()];

      // HANDLE error if form is not found
      if (!form) {
        toast.error("Form not found");
        return;
      }

      router.push(form.link(props.unitId, task.status !== "TO SUBMIT"));

    }

    return (
      <Card sx={{minHeight: !isMobile ? 300:undefined, overflow: "hidden", pb: isMobile ? 4 : 0, height: !isMobile ? 300: undefined, display: "flex", flexDirection: "column"}}>
            <CardHeader
              title="Tasks"
              sx={{ pb: 2, mb:1, backgroundColor: "rgba(0,0,0,0.05)"}}
              action={
                !isMobile && <Button endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}>View All</Button>
              }
            />

            <Scrollbar sx={{overflowY:"auto", flexGrow: 1}}>
              <Stack divider={ <Divider sx={{borderStyle: 'dashed'}} /> }>

                  {props.tasks.map(
                      (item) => (
                        <Box
                          key={item.formId}
                          sx={{
                            pl: 2,
                            pr: 1,
                            py: 1.5,
                            display: 'flex',
                          }}
                        >
                          <Link color='inherit' sx={{ cursor: 'pointer', pr:1}} onClick={() => handleClick(item)}> {item.task} </Link>
                          <Label
                            variant="soft"
                            color={
                              (item.status === 'new' && 'primary') ||
                              (item.status === 'in-progress' && 'info') ||
                              (item.status === 'due' && 'warning') ||
                              (item.status === 'overdue' && 'error') ||
                              'error'
                            }
                          >
                            {item.status}
                          </Label>
                        </Box>
                  ))}

                  {!props.tasks.length && <Typography variant="subtitle2" align="center" justifySelf={"center"}>
                    No tasks available
                  </Typography>}

              </Stack>
            </Scrollbar>
        </Card>
    )
}
