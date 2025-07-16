import React, { useEffect, useState } from 'react';

import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import HistoricalRow from './historical-row';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

import DATA from '@units/GF-09/FORM03.json';

import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadDashboard } from 'src/components/table/table-head-dashboard';
import { type IHeaderLabel } from 'src/types/common';

import awsAxios from 'src/utils/aws-axios';
import { FORMFLOW } from 'src/types/forms/form-names';

type versionData = { version: number; status: number; link: string };

const formRows = [
  { number: 14, title: 'Civiil Defense Drawing', formNumber: 14 },
  { number: 15, title: 'Form 09 - Pre-Mobilization Requirements', formNumber: 15 },
  { number: 16, title: 'Form 08 - Joint Inspection for Site Handover', formNumber: 16 },
  { number: 17, title: 'Form 09A - NOC for Tenant Mobilization', formNumber: 17 },
  { number: 18, title: 'Hoardings Installation', formNumber: 18 },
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

export default function MobilizationTab({ headerLabels, unitId }: Props) {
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
