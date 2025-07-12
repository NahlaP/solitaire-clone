import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';

import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadDashboard } from 'src/components/table/table-head-dashboard';
import { type IHeaderLabel } from 'src/types/common';

import MilestoneRow from './milestone-row';
import { IForm03 } from 'src/types/forms/form03';

type Props = {
  headerLabels: IHeaderLabel[];
  data?: IForm03 | null; // Assuming data is of type IForm03 or null
};

export default function DesignTab({ headerLabels, data }: Props) {
  return (
    <Scrollbar>
      <Table>
        <TableHeadDashboard
          sx={{ background: '#fff', backgroundColor: '#fff' }}
          headLabel={headerLabels}
        />
        <TableBody>
          {/* <TableRow>
            <TableCell>1</TableCell> <TableCell>Kick-off Meeting</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>2</TableCell><TableCell>Tenant Authorized Rep (TAR) Appointment (Form 2)</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>3</TableCell><TableCell>Designer Appointment (Form 2)</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>4</TableCell><TableCell>*Concept Design Submission (Form 4)</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>5</TableCell><TableCell>*ARCH Final/Detail Compliant submission date (Forms 5/5a)</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>6</TableCell><TableCell>*MEP Drawings Compliant submission date (Form 6)</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>7</TableCell><TableCell>Contractor Appointment (Form 2)</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>8</TableCell><TableCell>*Fit-out period as per the lease</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow> */}

          <MilestoneRow number={1} title="Received Proposal to Lease Form (PTLF)" date="" />

          <MilestoneRow
            number={2}
            title="Kick Off Meeting Invite"
            date={data?.formFields?.komDate || ''}
          />

          <MilestoneRow
            number={3}
            title="Tenant Authorized Rep (TAR) Appointment (Form 02)"
            date={data?.formFields?.tarAppointmentDate || ''}
          />

          <MilestoneRow
            number={4}
            title="Designer Appointment (Form 02)"
            date={data?.formFields?.designerAppointmentDate || ''}
          />

          <MilestoneRow
            number={5}
            title="Concept Design (Form 04)"
            date={data?.formFields?.conceptDesignSubmissionDate || ''}
          />

          <MilestoneRow
            number={6}
            title="Arch Details (Form 05)"
            date={data?.formFields?.archDetailCompliantSubmissionDate || ''}
          />
        </TableBody>
      </Table>
    </Scrollbar>
  );
}
