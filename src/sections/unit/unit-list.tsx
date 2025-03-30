import { useState } from 'react';

// mui
import { Box, Card, Stack, Button, Divider, Typography, CardHeader } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import {
  DataGrid,
  GridColDef,
  GridRowSelectionModel,
  GridToolbarExport,
  GridActionsCellItem,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
} from '@mui/x-data-grid';

// routes
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';
import useIsMobile from 'src/hooks/use-mobile';

import { type IUnit } from 'src/types/unit';
import unitsData from 'src/_mock/_units/units.json';
import UnitNewEditForm from './unit-new-edit-form';

export default function UnitList() {
  const confirmDeleteRows = useBoolean();
  const addEditUnit = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);
  const [units, setUnits] = useState<IUnit[]>(unitsData);
  const [currentUnit, setCurrentUnit] = useState<IUnit | null>(null);

  const handleAddEditUnit = (updatedUnit: IUnit) => {
    setUnits((prevUnits) => {
      const index = prevUnits.findIndex((t) => t.id === updatedUnit.id);
      if (index !== -1) {
        return prevUnits.map((t) => (t.id === updatedUnit.id ? updatedUnit : t));
      }
      return [...prevUnits, updatedUnit];
    });

    addEditUnit.onFalse();
  };

  const handleEditUnit = (Unit: IUnit) => {
    setCurrentUnit(Unit);
    addEditUnit.onTrue();
  };

  const handleDeleteUnit = (id: number) => {
    setUnits((prevUnits) => prevUnits.filter((t) => t.id !== id));
  };

  const handleDeleteAll = () => {
    setUnits((prevUnits) => prevUnits.filter((Unit) => !selectedRowIds.includes(Unit.id)));
    setSelectedRowIds([]);
    confirmDeleteRows.onFalse();
  };

  const columns: GridColDef[] = [
    {
      field: 'unitNumber',
      headerName: 'Unit Number',
      flex: 1,
      minWidth: 260,
      filterable: true,
      hideable: false,
    },
    {
      field: 'category',
      headerName: 'Category',
      flex: 1,
      filterable: true,
    },
    {
      field: 'subCategory',
      headerName: 'Sub-Category',
      flex: 1,
      filterable: true,
    },
    {
      field: 'dateCreated',
      headerName: 'Date Created',
      filterable: true,
    },
    {
      field: 'version',
      headerName: 'Version',
      filterable: true,
    },
    {
      field: 'actions',
      type: 'actions',
      disableColumnMenu: true,
      sortable: false,
      filterable: false,
      align: 'right',
      headerAlign: 'right',
      getActions: (params: { row: IUnit }) => [
        <GridActionsCellItem
          label="Edit"
          showInMenu
          icon={<Iconify icon="solar:pen-bold" />}
          onClick={() => handleEditUnit(params.row)}
        />,
        <GridActionsCellItem
          label="Delete"
          showInMenu
          icon={<Iconify icon="solar:trash-bin-trash-bold" />}
          onClick={() => handleDeleteUnit(params.row.id)}
        />,
      ],
    },
  ];

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={unitsData}
      checkboxSelection
      disableRowSelectionOnClick
      pageSizeOptions={[5, 10, 25]}
      onRowSelectionModelChange={(newSelectionMode) => {
        setSelectedRowIds(newSelectionMode);
      }}
      slots={{
        toolbar: () => (
          <>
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
                  <Button
                    size="small"
                    startIcon={<Iconify icon="mingcute:add-line" />}
                    onClick={() => {
                      setCurrentUnit(null);
                      addEditUnit.onTrue();
                    }}
                  >
                    Add Unit
                  </Button>

                  {!!selectedRowIds.length && (
                    <Button
                      size="small"
                      startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                      color="error"
                      onClick={confirmDeleteRows.onTrue}
                    >
                      Delete ({selectedRowIds.length})
                    </Button>
                  )}
                  <GridToolbarColumnsButton />
                  <GridToolbarFilterButton />
                  {/* <GridToolbarExport /> */}
                </Stack>
              </Stack>
            </GridToolbarContainer>
          </>
        ),
      }}
    />
  );

  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <Card>{renderDataGrid}</Card>
      </Box>

      <ConfirmDialog
        title="Delete"
        open={confirmDeleteRows.value}
        onClose={confirmDeleteRows.onFalse}
        content={
          <>
            Are you sure you want to delete <strong> {selectedRowIds.length} </strong> items?
          </>
        }
        action={
          <Button color="error" onClick={handleDeleteAll}>
            Delete
          </Button>
        }
      />
      <UnitNewEditForm
        open={addEditUnit.value}
        onClose={addEditUnit.onFalse}
        onEditCreate={handleAddEditUnit}
        newId={units.length + 1}
        currentUnit={currentUnit}
      />
    </>
  );
}
