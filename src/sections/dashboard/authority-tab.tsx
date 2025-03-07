import Table from '@mui/material/Table'
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";

import { Scrollbar } from "src/components/scrollbar";
import { TableHeadDashboard } from 'src/components/table/table-head-dashboard';

import { type IHeaderLabel } from "src/types/common";

import DATA from "@units/GF-09/FORM03.json";

type Props = {
  headerLabels: IHeaderLabel[];
};

export default function AuthorityTab({ headerLabels }: Props){
  return (
    <Scrollbar>
      <Table>
        <TableHeadDashboard headLabel={headerLabels} />
        <TableBody>
          <TableRow>
            <TableCell>9</TableCell> <TableCell>Municipality building permit</TableCell><TableCell></TableCell><TableCell>{DATA.fields.municipalityBuildingPermitDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>10</TableCell><TableCell>Civil Defense Fire Life Safety approval</TableCell><TableCell></TableCell><TableCell>{DATA.fields.civilDefenseFireLifeSafetyApprovalDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>11</TableCell><TableCell>Civil Defense shop drawing approval + LPG (as applicable)</TableCell><TableCell></TableCell><TableCell>{DATA.fields.civilDefenseShopDrawingApprovalLPGDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>12</TableCell><TableCell>W&E drawing approval by SEC</TableCell><TableCell></TableCell><TableCell>{DATA.fields.weDrawingApprovalDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>13</TableCell><TableCell>OTHERS: CID/HA/CB/Food Authority</TableCell><TableCell></TableCell><TableCell>{DATA.fields.othersDate}</TableCell>
          </TableRow>

        </TableBody>
      </Table>
    </Scrollbar>
  )
}
