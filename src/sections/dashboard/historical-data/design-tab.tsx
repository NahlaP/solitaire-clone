import React, { useEffect, useState } from 'react';

import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import HistoricalRow from './historical-row';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadDashboard } from 'src/components/table/table-head-dashboard';
import { type IHeaderLabel } from 'src/types/common';

import awsAxios from 'src/utils/aws-axios';
import { FORMFLOW } from 'src/types/forms/form-names';

type versionData = { version: number; status: number; link: string };

const formRows = [
  { number: 6, title: 'Form 02B - TAR-Designer Appointment Approval', formNumber: 6 },
  { number: 7, title: 'Form 04 - Concept Design Submission List', formNumber: 7 },
  { number: 8, title: 'Form 07 - Tenant Variation Request', formNumber: 8 },
  { number: 9, title: 'Form 05 - ARCH Detail Design', formNumber: 9 },
  { number: 10, title: 'Form 06 - MEP Detail Design', formNumber: 10 },
  { number: 11, title: 'Material Sample', formNumber: 11 },
  { number: 12, title: 'Form 02C - TAR-Contractor Appointment Approval', formNumber: 12 },
  { number: 13, title: 'Hoarding Graphics', formNumber: 13 },
];

type Props = {
  headerLabels: IHeaderLabel[];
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

export default function DesignTab({ headerLabels, unitId }: Props) {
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
