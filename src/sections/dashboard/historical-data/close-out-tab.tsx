import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';

import DATA from '@units/GF-09/FORM03.json';

import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadDashboard } from 'src/components/table/table-head-dashboard';

import { type IHeaderLabel } from 'src/types/common';

type Props = {
  headerLabels: IHeaderLabel[];
};

export default function ClouseOutTab({ headerLabels }: Props) {
  return (
    <Scrollbar>
      <Table>
        <TableHeadDashboard headLabel={headerLabels} />
        <TableBody>
          <TableRow>
            <TableCell>14</TableCell>{' '}
            <TableCell>Est Early Unit Handover / Physical Site Possession (Form 8)</TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.earlyUnitHandoverDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>15</TableCell>
            <TableCell>Site Mobilization NOC can start on completion of (Form 9) </TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.siteMobilizationNOCDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>16</TableCell>
            <TableCell>*Lease Fit-out Commencement Date</TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.leaseFitOutCommencementDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>17</TableCell>
            <TableCell>Ceiling Closure</TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.ceilingClosureDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>18</TableCell>
            <TableCell>Shop Front Start</TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.shopFrontStartDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>19</TableCell>
            <TableCell>Second Fix Start</TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.secondFixStartDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>20</TableCell>
            <TableCell>Shop front Completion and Signage</TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.shopFrontCompletionAndSignageDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>21</TableCell>
            <TableCell>MEP Services Energisation Start</TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.mepServicesEnergisationStartDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>22</TableCell>
            <TableCell>Merchandise/Stocking Start</TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.merchandisingStartDate}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>23</TableCell>
            <TableCell>**Estimated Opening/Trade Date</TableCell>
            <TableCell></TableCell>
            <TableCell>{DATA.fields.estimatedOpeningTradeDate}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Scrollbar>
  );
}
