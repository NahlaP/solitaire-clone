import { useState } from 'react';
import { useForm } from 'react-hook-form';

// mui
import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import {
  DataGrid,
  GridToolbarExport,
  GridActionsCellItem,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
} from '@mui/x-data-grid';
import InputAdornment from '@mui/material/InputAdornment';

// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import DATA from "@units/GF-09/FORM01.json";

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import { type ITenantMerchandise } from 'src/types/forms/formTenantMerchandise';
import NewMerchandiseDialog from './formTenantMerchandise-new-item-dialog';
import useIsMobile from 'src/hooks/use-mobile';

const MERCHANDISE_LIST_MOCK = [
  {
    id: 1,
    photoReference: [],
    merchandise: 'Bracelet',
    uploadDate: Date(),
    status: 'New',
  },
  {
    id: 2,
    photoReference: [],
    merchandise: 'Ballet Shoes',
    uploadDate: Date(),
    status: 'Approved',
  },
  {
    id: 3,
    photoReference: [],
    merchandise: 'Tote Bag',
    uploadDate: Date(),
    status: 'New',
  },
  {
    id: 4,
    photoReference: [],
    merchandise: 'Perfume',
    uploadDate: Date(),
    status: 'Approved',
  },
  {
    id: 5,
    photoReference: [],
    merchandise: 'Leather Goods',
    uploadDate: Date(),
    status: 'New',
  },
];

const columns: GridColDef[] = [
  {
    field: 'photoReference',
    headerName: 'Photo Reference',
    flex: 1,
    minWidth: 160,
    filterable: false,
    // renderCell: (params) => <RenderCellPhotoRef params={params} />,
  },
  {
    field: 'merchandise',
    headerName: 'Merchandise',
    flex: 1,
    minWidth: 260,
    filterable: false,
    hideable: false,
  },
  {
    field: 'uploadDate',
    headerName: 'Date Uploaded',
    flex: 1,
    minWidth: 160,
    filterable: true,
    // renderCell: (params) => <RenderCellPhotoRef params={params} />,
  },
  {
    field: 'status',
    headerName: 'Status',
    filterable: true,
    // renderCell: (params) => <RenderCellStatus params={params} />,
  },
  {
    field: 'actions',
    type: 'actions',
    disableColumnMenu: true,
    sortable: false,
    filterable: false,
    align: 'right',
    headerAlign: 'right',
    getActions: () => [
      <GridActionsCellItem label="View" showInMenu icon={<Iconify icon="solar:eye-bold" />} />,
      <GridActionsCellItem label="Edit" showInMenu icon={<Iconify icon="solar:pen-bold" />} />,
      <GridActionsCellItem
        label="Delete"
        showInMenu
        icon={<Iconify icon="solar:trash-bin-trash-bold" />}
      />,
    ],
  },
];

type Props = {
  currentFormTenantMerchandise?: ITenantMerchandise;
  unitNo?: string;
};

export default function FormTenantMerchandiseNewEditForm({
  currentFormTenantMerchandise,
  unitNo,
}: Props) {
  const isMobile = useIsMobile();
  const confirmDeleteRows = useBoolean();
  const addEditMerchandiseList = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);

  const methods = useForm({
    // resolver: zodResolver(Form14Schema),
    // defaultValues
  });

  const {
    reset,
    watch,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const router = useRouter();

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentFormTenantMerchandise ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.product.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const renderUnitDetails = (
    <Box
      display="grid"
      gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
      sx={{ m: 4 }}
    >
      <Stack spacing={1.5} sx={{ typography: 'body2', mb: 1.5 }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit No.:
          </Box>
          {DATA.unitId}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit Name:
          </Box>
          {DATA.tenantDetails.shop}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Location:
          </Box>
          {DATA.unitDetails.floor}
        </Stack>
      </Stack>
      <Stack sx={{ typography: 'body2' }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Date:
          </Box>
          {DATA.metaData.dateCreated}
        </Stack>
      </Stack>
    </Box>
  );

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={MERCHANDISE_LIST_MOCK}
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
                <Typography variant="h6">Material List</Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    startIcon={<Iconify icon="mingcute:add-line" />}
                    onClick={addEditMerchandiseList.onTrue}
                  >
                    Add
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
                  <GridToolbarExport />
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
      <Form methods={methods} onSubmit={onSubmit}>
        <Card>
          <CardHeader title="Unit Details" subheader={isMobile && "Tenant Merchandise List"} />
          {renderUnitDetails}
          <Divider sx={{ borderStyle: 'dashed' }} />
          {renderDataGrid}
        </Card>
      </Form>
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
      <NewMerchandiseDialog
        open={addEditMerchandiseList.value}
        onClose={addEditMerchandiseList.onFalse}
        onEditCreate={() => null}
        newId={0}
      />
    </>
  );
}
