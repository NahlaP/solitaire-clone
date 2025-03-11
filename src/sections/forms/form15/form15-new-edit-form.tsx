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
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import { type IForm15 } from 'src/types/forms/form15';
import NewItemDialog from './form15-new-item-dialog';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import useIsMobile from 'src/hooks/use-mobile';

const SNAG_LIST_MOCK = [
  {
    id: 1,
    snagDescription: 'test description 01',
    status: 'OPEN',
    completionDate: '',
    reInspectionDate: '',
  },
  {
    id: 2,
    snagDescription: 'test description 02',
    status: 'CLOSED',
    completionDate: '',
    reInspectionDate: '',
  },
  {
    id: 3,
    snagDescription: 'test description 03',
    status: 'OPEN',
    completionDate: '',
    reInspectionDate: '',
  },
  {
    id: 4,
    snagDescription: 'test description 04',
    status: 'CLOSED',
    completionDate: '',
    reInspectionDate: '',
  },
];

const columns: GridColDef[] = [
  {
    field: 'snagDescription',
    headerName: 'Description',
    flex: 1,
    minWidth: 260,
    filterable: false,
    hideable: false,
  },
  {
    field: 'status',
    headerName: 'Status',
    filterable: true,
    // renderCell: (params) => <RenderCellStatus params={params} />,
  },
  {
    field: 'completionDate',
    headerName: 'Completion Date',
    filterable: true,
    // renderCell: (params) => <RenderCellStatus params={params} />,
  },
  {
    field: 'reInspectionDate',
    headerName: 'Re-Inspection Date',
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
  currentForm15?: IForm15;
  unitNo?: string;
};

export default function Form15NewEditForm({ currentForm15, unitNo }: Props) {
  const isMobile = useIsMobile();
  const confirmDeleteRows = useBoolean();
  const addEditSnagList = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);

  const methods = useForm({
    // resolver: zodResolver(Form14Schema),
    // defaultValues
  });

  const isApproved = currentForm15?.recordStatus === 'APPROVED';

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
      toast.success(currentForm15 ? 'Update success!' : 'Create success!');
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
          {currentForm15?.unitId}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit Name:
          </Box>
          {currentForm15?.tenantDetails.shop}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Location:
          </Box>
          {currentForm15?.unitDetails.floor}
        </Stack>
      </Stack>
      <Stack sx={{ typography: 'body2' }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Date:
          </Box>
          {currentForm15?.metaData.dateCreated}
        </Stack>
      </Stack>
    </Box>
  );

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={currentForm15?.fields.inspectionItems || []}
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
        <Typography variant="subtitle1" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Status Reference:
        </Typography>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          <ul>
            <li>A. MUST BE COMPLETED BEFORE OPENING (RE-INSPECTION REQUIRED / DEFFERED OPENING)</li>
            <li>B. MUST BE COMPLETED AS PER MENTIONED DATE</li>
            <li>C. TO COMPLETE ASAP</li>
          </ul>
        </Typography>

        <Divider />

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Remarks
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.remarksChecklist1" label="Complies with approved design" />

        <Field.Checkbox disabled={isApproved} name="fields.remarksChecklist2" label="Others:" />
        <Field.Text disabled={isApproved} name="fields.othersComments" label="Others" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Acknowledged by TAR / PM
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
          <Field.Text name="TARName" label="TAR" value={TAR_VALUE} disabled />
          <Field.Autocomplete
            name="ApprovalStatus"
            label="Approval Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'For Revision']}
          />

          <Field.DatePicker name="fields.tarAcknowledgementDate" label="Acknowledgement Date" disabled={isApproved} />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Acknowledged by RDD/ Design Manager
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

          <Field.DatePicker name="fields.rddAcknowledgementDate" label="Acknowledgement Date" disabled={isApproved} />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm15 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <>
      <Form methods={methods} onSubmit={onSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <Card>
            <CardHeader title="Unit Details" subheader={isMobile && "ARCHITECTURAL INSPECTION REPORT"} sx={{ mb: 3 }} />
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
