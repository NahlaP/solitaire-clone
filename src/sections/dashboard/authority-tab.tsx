import Table from '@mui/material/Table'
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";

import { Scrollbar } from "src/components/scrollbar";
import { TableHeadCustom } from "src/components/table";

import { type IHeaderLabel } from "src/types/common";

type Props = {
  headerLabels: IHeaderLabel[];
};

export default function AuthorityTab({ headerLabels }: Props){
  return (
    <Scrollbar>
      <Table>
        <TableHeadCustom headLabel={headerLabels} />
        <TableBody>
          <TableRow>
            <TableCell>9</TableCell> <TableCell>Municipality building permit</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>10</TableCell><TableCell>Civil Defense Fire Life Safety approval</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>11</TableCell><TableCell>Civil Defense shop drawing approval + LPG (as applicable)</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>12</TableCell><TableCell>W&E drawing approval by SEC</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>13</TableCell><TableCell>OTHERS: CID/HA/CB/Food Authority</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

        </TableBody>
      </Table>
    </Scrollbar>
  )
}
