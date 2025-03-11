import { useMemo, useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// mui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import { Button } from '@mui/material';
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

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';
import { Scrollbar } from 'src/components/scrollbar';
import { Iconify } from 'src/components/iconify';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { IFormKOM2, FormKOM2Schema, FormKOM2SchemaType } from 'src/types/forms/formKOM2';
import { useBoolean } from 'src/hooks/use-boolean';
import NewMeeting from './formKOM2-new-meeting-dialog';
import FormKOM2DownloadButton from './formKOM2-download-button';
import { TAR_VALUE } from '@units/GF-09/default';
import useIsMobile from 'src/hooks/use-mobile';

const MEETING_LIST_MOCK = [
  { id: 1, subject: 'Subject 01', meetingDate: Date() },
  { id: 2, subject: 'Subject 02', meetingDate: Date() },
  { id: 3, subject: 'Subject 03', meetingDate: Date() },
  { id: 4, subject: 'Subject 04', meetingDate: Date() },
  { id: 5, subject: 'Subject 05', meetingDate: Date() },
];

const columns: GridColDef[] = [
  {
    field: 'subject',
    headerName: 'Subject',
    flex: 1,
    minWidth: 260,
    filterable: false,
    hideable: false,
  },
  {
    field: 'meetingDate',
    headerName: 'Date of Meeting',
    flex: 1,
    minWidth: 160,
    filterable: false,
    // renderCell: (params) => <RenderCellPhotoRef params={params} />,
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
  currentFormKOM2?: IFormKOM2;
  unitNo?: string;
};

export default function FormKOM2NewEditForm({ currentFormKOM2, unitNo }: Props) {
  const isMobile = useIsMobile();
  const confirmDeleteRows = useBoolean();
  const addEditMeetingList = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);
  const meetingForm = useBoolean();
  const handleNewMeeting = useCallback(() => {
    // createUser(newUser);
    // mutate(endpoints.users.create);
    toast('Meeting successfully added!');
  }, []);

  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentFormKOM2),
      ...{
        fields: currentFormKOM2?.fields || {
          checklist: {
            milestoneDocument: false,
            archTenantManual: false,
            mepMatrix: false,
            archLOD: false,
            mepTenanManual: false,
            mepLOD: false,
            rddProccessForm: false,
            archMepRequirements: false,
            logisticsManual: false,
            komDate: "",
          },
          meetingList: [],
          tarAcknowledgementDate: "",
        },
      },
    }),
    [currentFormKOM2]
  );

  const isApproved = currentFormKOM2?.recordStatus === 'APPROVED';

  const methods = useForm<FormKOM2SchemaType>({
    resolver: zodResolver(FormKOM2Schema),
    defaultValues,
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
      toast.success(currentFormKOM2 ? 'Update success!' : 'Create success!');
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
          {currentFormKOM2?.unitId}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit Name:
          </Box>
          {currentFormKOM2?.tenantDetails.shop}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Location:
          </Box>
          {currentFormKOM2?.unitDetails.floor}
        </Stack>
      </Stack>
      <Stack sx={{ typography: 'body2' }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Date:
          </Box>
          {currentFormKOM2?.metaData.dateCreated}
        </Stack>
      </Stack>
    </Box>
  );

  const renderLease = (
    <Card>
      <CardHeader title="Unit Details" subheader="Unit Information" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="tenantDetails.shop" label="Shop Name" disabled />
          <Field.Text name="unitDetails.unitNumber" label="Unit Number" disabled />

          <Field.Text name="unitDetails.floor" label="Location" disabled />
          <Field.DatePicker name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={defaultValues.fields.meetingList}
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
                <Typography variant="h6">Meeting List</Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    startIcon={<Iconify icon="mingcute:add-line" />}
                    onClick={addEditMeetingList.onTrue}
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

  const renderAcknowledgementReceipt = (
    <Card>
      <CardHeader title="Acknowledgement Receipt of RDD Documents" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.DatePicker name="KOMDate" label=" KOM Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Checklist of Documents Issued to Tenant
        </Typography>
        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >

          <Box>
            <Field.Checkbox disabled={isApproved}
              name="fields.checklist.milestoneDocument"
              label="Milestone Document (Form 3)"
            />
            <Button onClick={() => router.push("/forms/form03/UNIT%2301/create")} variant="contained" size="small" color="primary" sx={{ mt: 0.5 }}>
              Assign Miletstones
            </Button>
          </Box>

          <Box>
            <Field.Checkbox disabled={isApproved}
              name="fields.checklist.archTenantManual"
              label="Design Criteria / Tenant Manual - ARCH"
            />
            <FormKOM2DownloadButton />
          </Box>

          <Box>
            <Field.Checkbox disabled={isApproved}
              name="fields.checklist.mepMatrix"
              label="Condition of Premises / MEP Matrix (refer to LOD)"
            />
            <FormKOM2DownloadButton />
          </Box>

          <Box>
          <Field.Checkbox disabled={isApproved}
            name="fields.checklist.archLOD"
            label="Architectural Lease Outline Diagram (LOD)"
          />
          <FormKOM2DownloadButton />
          </Box>

          <Box>
          <Field.Checkbox disabled={isApproved}
            name="fields.checklist.mepTenanManual"
            label="Design Criteria / Tenant Manual - MEP"
          />
          <FormKOM2DownloadButton />
          </Box>

          <Box>
          <Field.Checkbox disabled={isApproved}
            name="fields.checklist.mepLOD"
            label="MEP Lease Outline Diagram (LOD)"
          />
          <FormKOM2DownloadButton />
          </Box>

          <Box>
          <Field.Checkbox disabled={isApproved}
            name="fields.checklist.rddProccessForm"
            label="RDD Process Forms 1a, 2, 3, 4, 5/5a, 6"
          />
          <FormKOM2DownloadButton />
          </Box>

          <Box>
          <Field.Checkbox disabled={isApproved}
            name="fields.checklist.archMepRequirements"
            label="Others - ARCH & MEP Mandatory Requirements"
          />
          <FormKOM2DownloadButton />
          </Box>

          <Box>
          <Field.Checkbox disabled={isApproved}
            name="fields.checklist.logisticsManual"
            label="Logistic Manual - To Handover to Tenant's PM/Contractore at the time of Pre-Mobilization Meeting"
          />
          <FormKOM2DownloadButton />
          </Box>
        </Box>
        <Field.Text disabled={isApproved} name="Overall Comment" label="Overall Comment" multiline />
      </Stack>
    </Card>
  );

  const renderConfirmation = (
    <Card>
      <CardHeader title="Tenant Acknowledgement" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          The Tenant hereby acknowledged receipt of the documents from Landlord&apos;s Retail Design
          and Delivery (RDD) team as listed/checked above.
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          The Tenant further acknowledged that the unit&apos;s Fit-out process has started from
          Kick-off meeting date and shall fully comply with associated obligations pursuant to the
          Lease.
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          The Tenant undertakes that the Landlord will not be held liable for any cost associated to
          design and fitout process in the event of non-execution or termination of Lease Agreement.
        </Typography>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Tenant Assigned Representative
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="TARName" value={TAR_VALUE} label="TAR" disabled />

          <Field.DatePicker name="fields.tarAcknowledgementDate" label="Acknowledgement Date" disabled={isApproved} />
        </Box>
      </Stack>
    </Card>
  );

  return (
    <>
      <Form methods={methods} onSubmit={onSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <Card>
            <CardHeader title="Unit Details" subheader={isMobile && "MOM"} sx={{ mb: 3 }} />
            <Divider />
            {renderUnitDetails}
            <Divider sx={{ borderStyle: 'dashed' }} />
            {renderDataGrid}
          </Card>
          {renderAcknowledgementReceipt}
          {renderConfirmation}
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
      <NewMeeting
        open={addEditMeetingList.value}
        onClose={addEditMeetingList.onFalse}
        onEditCreate={() => null}
      />
    </>
  );
}
