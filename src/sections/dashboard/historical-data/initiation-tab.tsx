import React, { useEffect, useState } from 'react';

import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import HistoricalRow from './historical-row';

import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadDashboard } from 'src/components/table/table-head-dashboard';
import { type IHeaderLabel } from 'src/types/common';

import awsAxios from 'src/utils/aws-axios';
import { FORMFLOW } from 'src/types/forms/form-names';

import { IForm03 } from 'src/types/forms/form03';

type versionData = { version: number; status: number; link: string };

const formRows = [
  { number: 1, title: 'Received Proposal to Lease Form (PTLF)', formNumber: 1 },
  { number: 2, title: 'Form 03 - Fit-Out Milestone', formNumber: 2 },
  { number: 3, title: 'Kick-Off Meeting', formNumber: 3 },
  {
    number: 4,
    title: 'Form 02A - Tenant Assigned Representative (TAR) Appointment',
    formNumber: 4,
  },
  { number: 5, title: 'Minutes of Kick-Off Meeting', formNumber: 5 },
];

type Props = {
  headerLabels: IHeaderLabel[];
  data?: IForm03 | null; // Assuming data is of type IForm03 or null
  unitId: string;
};

function useFormVersions(unitId: string, formNumber: number) {
  const [versions, setVersions] = useState<versionData[]>([]);
  useEffect(() => {
    if (!unitId) return;
    const fetchVersions = async () => {
      try {
        const { data } = await awsAxios.get(`/forms/unit/${unitId}/form/${formNumber}/details`);
        if (data && Array.isArray(data)) {
          const maxVersion = Math.max(...data.map((item: any) => item.version || 0));
          setVersions(
            data.map((item: any) => ({
              version: item.version || 0,
              status: item.statusId || 0,
              link:
                (item.version || 0) === maxVersion
                  ? FORMFLOW[formNumber.toString()].link(unitId, true)
                  : FORMFLOW[formNumber.toString()].link(unitId, true) + `?version=${item.version}`,
            }))
          );
        }
      } catch (error) {
        setVersions([]);
      }
    };
    fetchVersions();
  }, [unitId, formNumber]);
  return versions;
}

export default function InitiationTab({ headerLabels, data, unitId }: Props) {
  const [selectedVersions, setSelectedVersions] = useState<{ [formNumber: number]: number | '' }>(
    {}
  );

  return (
    <Scrollbar>
      <Table>
        <TableHeadDashboard headLabel={headerLabels} />
        <TableBody>
          {formRows.map(({ number, title, formNumber }) => {
            const versions = useFormVersions(unitId, formNumber);
            return (
              <HistoricalRow
                key={formNumber}
                number={number}
                title={title}
                date=""
                version={
                  <Select
                    value={selectedVersions[formNumber] ?? ''}
                    displayEmpty
                    onChange={(e) => {
                      const version = e.target.value as number;
                      setSelectedVersions((prev) => ({ ...prev, [formNumber]: version }));
                      const selected = versions.find((v) => v.version === version);
                      if (selected) window.location.href = selected.link;
                    }}
                    sx={{
                      width: 80,
                      '& .MuiSelect-select': {
                        height: 20,
                        display: 'flex',
                        alignItems: 'center',
                        padding: '5px',
                      },
                    }}
                  >
                    <MenuItem value="" disabled>
                      Version
                    </MenuItem>
                    {versions.map((v) => (
                      <MenuItem key={v.version} value={v.version}>
                        {v.version}
                      </MenuItem>
                    ))}
                  </Select>
                }
              />
            );
          })}
        </TableBody>
      </Table>
    </Scrollbar>
  );
}
