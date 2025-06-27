'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material';
import {
  DataGrid,
  GridColDef,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
  GridActionsCellItem,
} from '@mui/x-data-grid';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';
import UnitDialog from './unit-dialog';
import { toast } from 'sonner';
import awsAxios from 'src/utils/aws-axios';
import { IUnitList, UNITAPI } from 'src/types/official/unit';

export interface Unit {
  id: string;
  unitNumber: string;
  floor: string;
  zone: string;
  area: number;
}

export default function UnitList() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentUnit, setCurrentUnit] = useState<string | null>(null);

  // Fetch unit list
  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const { data } = await awsAxios.get(UNITAPI);

        const response = data as IUnitList[];

        if (Array.isArray(response) && response.length > 0) {
          setUnits(() =>
            response.map((item) => ({
              id: item.PK,
              unitNumber: item.unitNumber,
              floor: item.floor,
              zone: item.zone,
              area: item.area, // Placeholder, replace with actual area if available
              categoryName: item.categoryName, // Placeholder, replace with actual category name if available
            }))
          );
        }
      } catch (err) {
        toast.error('Error fetching units');
      }
    };

    fetchUnits();
  }, []);

  const handleDelete = async () => {
    try {
      const { data } = await awsAxios.delete(
        `${UNITAPI}/${selectedRowIds[0] ? encodeURIComponent(selectedRowIds[0]) : ''}`
      );

      if ('error' in data) {
        toast.error(data.error);
      } else {
        setUnits(units.filter((unit) => !selectedRowIds.includes(unit.id)));
        toast.success('Unit deleted successfully');
      }
    } catch (err) {
      console.log('ERROR', err);
      toast.error('Error deleting units');
    } finally {
      setSelectedRowIds([]);
      setConfirmDeleteOpen(false);
    }
  };

  const handleEdit = (id: string) => {
    const unitToEdit = units.find((unit) => unit.id === id);
    if (unitToEdit) {
      setCurrentUnit(unitToEdit.id);
      setEditMode(true);
      setDialogOpen(true);
    }
  };

  const handleAdd = () => {
    setEditMode(false);
    setDialogOpen(true);
  };

  const handleSave = (unit: Unit) => {
    if (editMode) {
      setUnits(units.map((u) => (u.id === unit.id ? unit : u)));
    } else {
      setUnits([unit, ...units]);
    }
    setDialogOpen(false);
    setCurrentUnit(null);
  };

  const columns: GridColDef[] = [
    {
      field: 'unitNumber',
      headerName: 'Unit Number',
      flex: 1,
      minWidth: 150,
    },
    {
      field: 'floor',
      headerName: 'Floor',
      flex: 1,
      minWidth: 150,
    },
    {
      field: 'zone',
      headerName: 'Zone',
      flex: 1,
      minWidth: 150,
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 180,
      getActions: (params) => [
        <GridActionsCellItem
          label="Edit"
          showInMenu
          icon={<Iconify icon="solar:pen-bold" />}
          onClick={() => handleEdit(params.id as string)}
        />,
        <GridActionsCellItem
          label="Delete"
          showInMenu
          icon={<Iconify icon="solar:trash-bin-trash-bold" />}
          onClick={() => {
            setSelectedRowIds([params.id as string]);
            setConfirmDeleteOpen(true);
          }}
        />,
      ],
    },
  ];

  const renderToolbar = () => (
    <GridToolbarContainer>
      <Stack
        direction="row"
        textAlign="center"
        justifyContent="space-between"
        spacing={1}
        sx={{ flexGrow: 1 }}
      >
        <Typography variant="h6">Unit List</Typography>
        <Stack direction="row" spacing={1}>
          <Button size="small" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleAdd}>
            Add
          </Button>
          <GridToolbarColumnsButton />
          <GridToolbarFilterButton />
          {/* <GridToolbarExport /> */}
        </Stack>
      </Stack>
    </GridToolbarContainer>
  );

  return (
    <>
      <Card>
        <DataGrid
          columns={columns}
          rows={units}
          checkboxSelection
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 25]}
          onRowSelectionModelChange={(newSelection) => setSelectedRowIds(newSelection as string[])}
          slots={{
            toolbar: renderToolbar,
          }}
          slotProps={{
            basePopper: {
              placement: 'bottom-end',
            },
          }}
        />
      </Card>
      <ConfirmDialog
        title="Delete"
        open={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
        content={
          <>
            Are you sure you want to delete <strong>{selectedRowIds.length}</strong> items?
          </>
        }
        action={
          <Button color="error" onClick={handleDelete}>
            Delete
          </Button>
        }
      />
      <UnitDialog
        open={dialogOpen}
        editMode={editMode}
        currentUnit={currentUnit}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />
    </>
  );
}
