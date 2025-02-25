import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';

import { useState } from 'react';
import { useForm } from 'react-hook-form';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
// mui
import LoadingButton from '@mui/lab/LoadingButton';
import {
  DataGrid,
  GridToolbarExport,
  GridActionsCellItem,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
} from '@mui/x-data-grid';

// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import { photoReferenceModel, type IForm16 } from 'src/types/forms/form16';

import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import NewItemDialog from './form16-new-item-dialog';
import useIsMobile from 'src/hooks/use-mobile';

const SNAG_LIST_MOCK = [
  {
    id: 1,
    itemDescription: 'test description 01',
    photoReference: [
      'https://media.istockphoto.com/id/1764547973/photo/man-earphones-or-laptop-typing-in-cafe-or-restaurant-for-university-college-or-school.jpg?s=1024x1024&w=is&k=20&c=GMp4GcAkqNGq-5OatB0gHeODucf7WTeE2rexdSeVND4=',
      'https://www.istockphoto.com/photo/young-man-working-in-coffee-shop-gm1359489739-432819878',
    ],
    status: 'OPEN',
  },
  { id: 2, itemDescription: 'test description 02', photoReference: [], status: 'CLOSED' },
  { id: 3, itemDescription: 'test description 03', photoReference: [], status: 'OPEN' },
  { id: 4, itemDescription: 'test description 04', photoReference: [], status: 'CLOSED' },
  { id: 5, itemDescription: 'test description 05', photoReference: [], status: 'OPEN' },
];

const columns: GridColDef[] = [
  {
    field: 'itemDescription',
    headerName: 'Description',
    flex: 1,
    minWidth: 260,
    filterable: false,
    hideable: false,
  },
  {
    field: 'photoReference',
    headerName: 'Photo Reference',
    flex: 1,
    minWidth: 160,
    filterable: false,
    renderCell: (params) => (
      <Stack direction="column" justifyItems="center">
        {(Array.isArray(params.value) && params.value.length > 0) && params.value.map((item:photoReferenceModel) => (
          <Typography>{item.photoItem}</Typography>
        ))}
      </Stack>
    )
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
  currentForm16?: IForm16;
  unitNo?: string;
};

export default function Form16NewEditForm({ currentForm16, unitNo }: Props) {
  const isMobile = useIsMobile();
  const confirmDeleteRows = useBoolean();
  const addEditSnagList = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);

  const methods = useForm({
    // resolver: zodResolver(Form14Schema),
    // defaultValues
  });

  const isApproved = currentForm16?.recordStatus === "APPROVED";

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
      toast.success(currentForm16 ? 'Update success!' : 'Create success!');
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
          {currentForm16?.unitId}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit Name:
          </Box>
          {currentForm16?.tenantDetails.shop}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Location:
          </Box>
          {currentForm16?.unitDetails.floor}
        </Stack>
      </Stack>
      <Stack sx={{ typography: 'body2' }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Date:
          </Box>
          {currentForm16?.metaData.dateCreated}
        </Stack>
      </Stack>
    </Box>
  );

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={currentForm16?.fields.archFinalSnagList || SNAG_LIST_MOCK}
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
                <Typography variant="h6">Snag List</Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    startIcon={<Iconify icon="mingcute:add-line" />}
                    onClick={addEditSnagList.onTrue}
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

  const renderApproval = (
    <Card>
      <CardHeader title="Overall Status" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Remarks:
        </Typography>
        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          This report forms part of Close-out Documentation Open status snags need clearance to
          obtain approved status
        </Typography>

        <Divider />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.Autocomplete
            name="ApprovalStatus"
            label="Approval Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'For Revision']}
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Inspected by RDD Design Manager
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.Text name="RDDName" value={RDD_VALUE} label="RDD Design Manager" disabled />
          <Field.Autocomplete
            name="ApprovalStatus"
            label="Approval Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'For Revision']}
          />

          <Field.DatePicker disabled={isApproved} name="fields.rddDesignInspectionDate" label="Inspection Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Acknowledged Report & Received by TAR / PM
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.Text name="TARName" value={TAR_VALUE} label="TAR" disabled={isApproved} />
          <Field.Autocomplete
            name="ApprovalStatus"
            label="Approval Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'For Revision']}
          />

          <Field.DatePicker disabled={isApproved} name="fields.tarAcknowledgementDate" label="Acknowledgement Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm16 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <>
      <Form methods={methods} onSubmit={onSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <Card>
            <CardHeader title="Unit Details" subheader={isMobile && "ARCHITECTURAL FINAL SNAG LISTT"} sx={{ mb: 3 }} />
            <Divider />
            {renderUnitDetails}
            <Divider sx={{ borderStyle: 'dashed' }} />
            {renderDataGrid}
          </Card>
          {renderApproval}
          {renderActions}
        </Box>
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
      <NewItemDialog
        open={addEditSnagList.value}
        onClose={addEditSnagList.onFalse}
        onEditCreate={() => null}
        newId={0}
      />
    </>
  );
}
