import Table from '@mui/material/Table'
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";

import { Scrollbar } from "src/components/scrollbar";
import { TableHeadCustom } from "src/components/table";
import { type IHeaderLabel } from "src/types/common";

import MilestoneRow from './milestone-row';


type Props = {
  headerLabels: IHeaderLabel[];
};

export default function DesignTab({ headerLabels }: Props){
  return (
    <Scrollbar>
      <Table>
        <TableHeadCustom headLabel={headerLabels} />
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

          <MilestoneRow number={1} title="Received Proposal to Lease Form (PTLF)" days={14} date="test due date" />

          <MilestoneRow number={2} title="Kick Off Meeting Invite" days={14} date="test due date" />

          <MilestoneRow number={3} title="Tenant Project Team Nomination" days={14} date="test due date" />

          <MilestoneRow number={4} title="Minutes of the Meetings (Form 02)" days={14} date="test due date" />
          
          <MilestoneRow number={5} title="Concept Design (Form 04)" days={14} date="test due date" />

          <MilestoneRow number={6} title="Arch Details (Form 05)" days={14} date="test due date" />
                   

        </TableBody>
      </Table>
    </Scrollbar>
  )
}
