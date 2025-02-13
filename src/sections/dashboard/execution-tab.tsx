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

export default function ExecutionTab({ headerLabels }: Props ){
  return(
    <Scrollbar>
      <Table>
        <TableHeadCustom headLabel={headerLabels} />
        <TableBody>
          <TableRow>
            <TableCell>14</TableCell> <TableCell>Est Early Unit Handover  / Physical Site Possession (Form 8)</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>15</TableCell><TableCell>Site Mobilization NOC can start on completion of (Form 9) </TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>16</TableCell><TableCell>*Lease Fit-out Commencement Date</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>17</TableCell><TableCell>Ceiling Closure</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>18</TableCell><TableCell>Shop Front Start</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>19</TableCell><TableCell>Second Fix Start</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>20</TableCell><TableCell>Shop front Completion and Signage</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>21</TableCell><TableCell>MEP Services Energisation Start</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>22</TableCell><TableCell>Merchandise/Stocking Start</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>23</TableCell><TableCell>**Estimated Opening/Trade Date</TableCell><TableCell>14</TableCell><TableCell>test due date</TableCell>
          </TableRow>

        </TableBody>
      </Table>
    </Scrollbar>
  )
}
