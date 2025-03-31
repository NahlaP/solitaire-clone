import { useState } from 'react';
import { useForm } from 'react-hook-form';

// mui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';
import {
  DataGrid,
  GridToolbarExport,
  GridActionsCellItem,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
} from '@mui/x-data-grid';

// routes
import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';
import useIsMobile from 'src/hooks/use-mobile';

import { type IUnit } from 'src/types/unit';
import { UnitDetails, TenantDetails, MetaData } from 'src/types/forms/form';
import UnitNewEditForm from './unit-new-edit-form';
import NewEditUnitDialog from './unit-new-edit-dialog';

type Props = {
  currentUnit?: IUnit;
};

export default function UnitList({ currentUnit }: Props) {
  const isMobile = useIsMobile();
  const router = useRouter();
  const confirmDeleteRows = useBoolean();
  const addEditUnit = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);
  const [unitLists, setUnitLists] = useState<IUnit['unitLists']>(currentUnit?.unitLists ?? []);

  const handleAddUnit = (
    newUnit: UnitDetails & {
      deliveryManager: string;
      designManager: string;
      tenant: TenantDetails;
      metaData: MetaData;
      version: number;
      currentVersion: number;
    }
  ) => {
    setUnitLists((prevUnits) => [
      ...(prevUnits ?? []),
      { ...newUnit, id: newUnit.id ?? (prevUnits?.length ? prevUnits.length + 1 : 1) },
    ]);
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
  ];

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={
        unitLists ? unitLists.map((unit, index) => ({ ...unit, id: unit.id ?? index + 1 })) : []
      }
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
                    onClick={addEditUnit.onTrue}
                  >
                    New Unit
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
                  {/* <GridToolbarColumnsButton />
                  <GridToolbarFilterButton />
                  <GridToolbarExport /> */}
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

      <NewEditUnitDialog
        open={addEditUnit.value}
        onClose={addEditUnit.onFalse}
        // TODO : fix typing for this
        // @ts-ignore
        onEditCreate={handleAddUnit}
      />

      <ConfirmDialog
        title="Delete"
        open={confirmDeleteRows.value}
        onClose={confirmDeleteRows.onFalse}
        content={
          <>
            Are you sure you want to delete <strong> {selectedRowIds.length} </strong> items?
          </>
        }
        action={<Button color="error">Delete</Button>}
      />
    </>
  );
}
