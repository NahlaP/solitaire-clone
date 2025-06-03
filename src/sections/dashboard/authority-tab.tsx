import Table from '@mui/material/Table'
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";

import { Scrollbar } from "src/components/scrollbar";
import { TableHeadDashboard } from 'src/components/table/table-head-dashboard';

import { type IHeaderLabel } from "src/types/common";

type Props = {
  headerLabels: IHeaderLabel[];
  milestoneDates?: {
    municipalityBuildingPermitDate?: string;
    civilDefenseFireLifeSafetyApprovalDate?: string;
    civilDefenseShopDrawingApprovalLPGDate?: string;
    weDrawingApprovalDate?: string;
    othersDate?: string;
  };
};

export default function AuthorityTab({ headerLabels, milestoneDates = {} }: Props) {
  return (
    <Scrollbar>
      <Table>
        <TableHeadDashboard headLabel={headerLabels} />
        <TableBody>
          <TableRow>
            <TableCell>9</TableCell>
            <TableCell>Municipality building permit</TableCell>
            <TableCell></TableCell>
            <TableCell>{milestoneDates.municipalityBuildingPermitDate || ""}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>10</TableCell>
            <TableCell>Civil Defense Fire Life Safety approval</TableCell>
            <TableCell></TableCell>
            <TableCell>{milestoneDates.civilDefenseFireLifeSafetyApprovalDate || ""}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>11</TableCell>
            <TableCell>Civil Defense shop drawing approval + LPG (as applicable)</TableCell>
            <TableCell></TableCell>
            <TableCell>{milestoneDates.civilDefenseShopDrawingApprovalLPGDate || ""}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>12</TableCell>
            <TableCell>W&E drawing approval by SEC</TableCell>
            <TableCell></TableCell>
            <TableCell>{milestoneDates.weDrawingApprovalDate || ""}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>13</TableCell>
            <TableCell>OTHERS: CID/HA/CB/Food Authority</TableCell>
            <TableCell></TableCell>
            <TableCell>{milestoneDates.othersDate || ""}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Scrollbar>
  );
}
