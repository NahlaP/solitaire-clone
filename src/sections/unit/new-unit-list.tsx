import { useState, useEffect } from 'react';

import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CardHeader from '@mui/material/CardHeader';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import { IconButton } from '@mui/material';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { usePopover, CustomPopover } from 'src/components/custom-popover';
import { useBoolean } from 'src/hooks/use-boolean';

import { IUnit } from 'src/types/unit';
import { UnitDetails, TenantDetails, MetaData } from 'src/types/forms/form';

import NewEditUnitDialog from './unit-new-edit-dialog';

const UNIT_LIST = [
  { id: 'unitNumber', label: 'Unit Number' },
  { id: 'category', label: 'Category' },
  { id: 'subcategory', label: 'Sub-Category' },
  { id: 'version', label: 'Version' },
];

export interface Unit {
  id: string;
  unitNumber: string;
  area: number;
  location: string;
  category: 'Line Shop' | 'F&B' | 'Anchor' | '';
  subCategory: string;
  deliveryManager: string;
  designManager: string;
  leasingAdmin: string;
  leasingOfficer: string;
  version: string;
}

const presetUnits: Unit[] = [
  {
    id: '1',
    unitNumber: 'GF#09',
    area: 462.5,
    location: 'Ground Floor',
    category: 'Line Shop',
    subCategory: 'Leather goods, sunglasses, perfumes and accessories',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '1',
  },
  {
    id: '2',
    unitNumber: 'GF#23',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '3',
    unitNumber: 'GF#07',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '4',
    unitNumber: 'GF#12',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '5',
    unitNumber: 'GF#15',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '6',
    unitNumber: 'GF#18',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '7',
    unitNumber: 'GF#21',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '8',
    unitNumber: 'GF#24',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '9',
    unitNumber: 'GF#27',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '10',
    unitNumber: 'GF#30',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '11',
    unitNumber: 'GF#33',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '12',
    unitNumber: 'GF#36',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '13',
    unitNumber: 'GF#39',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '14',
    unitNumber: 'GF#42',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
  {
    id: '15',
    unitNumber: 'GF#45',
    area: 0,
    location: '',
    category: '',
    subCategory: '',
    deliveryManager: '',
    designManager: '',
    leasingAdmin: '',
    leasingOfficer: '',
    version: '',
  },
];

export default function UnitList() {
  const [units, setUnits] = useState<Unit[]>(presetUnits);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);

  const handleOpenDialog = (unit?: Unit) => {
    setSelectedUnit(unit || null);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedUnit(null);
  };

  const handleSaveUnit = (unit: Unit) => {
    setUnits((prevUnits) => {
      if (unit.id) {
        return prevUnits.map((u) => (u.id === unit.id ? unit : u));
      }
      return [...prevUnits, { ...unit, id: (prevUnits.length + 1).toString() }];
    });
    handleCloseDialog();
  };

  const handleDeleteUnit = (id: string) => {
    setUnits((prevUnits) => prevUnits.filter((unit) => unit.id !== id));
  };

  return (
    <>
      <Box display="flex" justifyContent="flex-end">
        <Button color="primary" variant="contained" onClick={() => handleOpenDialog()}>
          Add Unit
        </Button>
      </Box>
      <Card sx={{ p: 0 }}>
        <Table sx={{ minWidth: 650, tableLayout: 'fixed' }}>
          <TableHead>
            <TableRow>
              {UNIT_LIST.map((column) => (
                <TableCell key={column.id} sx={{ fontWeight: 'bold' }}>
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
        </Table>

        <TableContainer sx={{ maxHeight: 400, overflowY: 'auto', display: 'block' }}>
          <Table sx={{ minWidth: 650, tableLayout: 'fixed' }}>
            <TableBody>
              {units.map((unit) => (
                <TableRow
                  key={unit.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => handleOpenDialog(unit)}
                >
                  <TableCell>{unit.unitNumber}</TableCell>
                  <TableCell>{unit.category}</TableCell>
                  <TableCell>{unit.subCategory}</TableCell>
                  <TableCell>{unit.version}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <NewEditUnitDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onEditCreate={handleSaveUnit}
        unit={selectedUnit || undefined}
      />
    </>
  );
}
