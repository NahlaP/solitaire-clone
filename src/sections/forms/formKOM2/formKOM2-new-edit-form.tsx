import { useMemo, useState, useCallback, useEffect } from 'react';
import { Controller, useForm, useFormContext } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// mui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import { Button, Input } from '@mui/material';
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
import { IFormKOM2, FormKOM2Schema, FormKOM2SchemaType, IMOM } from 'src/types/forms/formKOM2';
import { useBoolean } from 'src/hooks/use-boolean';
import NewMeeting from './formKOM2-new-meeting-dialog';
import FormKOM2DownloadButton from './formKOM2-download-button';
import { TAR_VALUE } from '@units/GF-09/default';
import useIsMobile from 'src/hooks/use-mobile';
import { FORMFLOW } from 'src/types/forms/form-names';
import { useCategoryStore } from 'src/store/useCategories';
import { editData, saveData, setBaseData } from 'src/lib/api';
import { useAuthContext } from 'src/auth/hooks';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { LoadingButton } from '@mui/lab';
import { NotFoundView } from 'src/sections/error';
import UnderConstruction from 'src/sections/error/under-contruction';
import NoAccess from 'src/sections/error/no-access';
import { useFileStore } from 'src/store/useFileStore';
import DisplayStatus from '../confirmation-modal/display-status';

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
      // <GridActionsCellItem label="View" showInMenu icon={<Iconify icon="solar:eye-bold" />} />,
      // <GridActionsCellItem label="Edit" showInMenu icon={<Iconify icon="solar:pen-bold" />} />,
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
  const { categories } = useCategoryStore();
  const { user } = useAuthContext();
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { fetchFiles, files } = useFileStore();

  // access control section
  const permissions = FORMFLOW["5"]
  const isEditor = permissions.submitter.some((role) => role === user?.role);
  const isReviser = permissions.reviewer?.some((role) => role === user?.role);
  const isSubmmited = currentFormKOM2?.statusId === 1;
  const isEditable =  isFieldEditable({
    isEditor,
    statusId: currentFormKOM2?.statusId,
  })

  const defaultValues = useMemo(
    () => currentFormKOM2 ? currentFormKOM2 : {
      formFields: {
        meetingList: []
      }
    },
    [currentFormKOM2]
  );
  
  const isApproved = currentFormKOM2?.statusId === 2;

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

  const values = watch();
  const dataRow = watch("formFields.meetingList");

  const addRow = (meeting:IMOM) => {
    setValue("formFields.meetingList", [...dataRow, meeting])
  }

  // REFETCH FILES TO MAKE SURE IT HAS A FRESH DOWNLOAD LINK
  useEffect(() => {

    // only fetch when reviser as they are the only ones who can download
    if (isReviser) {
      fetchFiles();

    }

  }, [isReviser])

  useEffect(() => {
    console.log("Files: ", files);
  }, [files])

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentFormKOM2) {
          const data = await setBaseData(unitNo || "", 5);

          const findCategory = categories.find((category) => category.id === data.categoryId);
          const findSubCategory = categories.find((category) => category.id === data.subcategoryId);

          reset({
            ...watch(),
            ...data,
            categoryName: findCategory?.name || "",
            subcategoryName: findSubCategory?.name || "",
          });
        }
      };
  
      fetchData();
    }
  }, [categories]);

  const saveAsDraft = async () => {

    setLoading(true);

    const data = values;

    
    try {

      let response = {
        success: false,
        message: ""
      }

      if (!currentFormKOM2) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
          createdByName: `${user?.firstName} ${user?.lastName}`,
        });

        response = serverResponse;
      }

      if (currentFormKOM2) {

        const serverResponse = await editData(
          unitNo || "",
          5,
          {
            ...data,
            statusId: 0,
            updatedByName: `${user?.firstName} ${user?.lastName}`,
          },
          user?.PK || ""
        );

        response = serverResponse;

      }

      if (response.success) {
        toast.success("Draft saved successfully");

        if (!currentFormKOM2) {
          router.replace(permissions.link(
            unitNo || "",
            true
          ))
        }

        if (currentFormKOM2) {
          router.refresh();
        }
      } else {
        toast.error(response.message);
      }
      
    } catch (error) {
      console.error(error);
      toast.error("Error while saving the draft");
    }

    setLoading(false);
  }

  const onSubmit = handleSubmit(async (data) => {
    try {

      let response = {
        success: false,
        message: ""
      }

      if (!currentFormKOM2) {
        const serverResponse = await saveData({
          ...data,
          statusId: 1,
          createdByName: `${user?.firstName} ${user?.lastName}`,
        });

        response = serverResponse;
      }

      if (currentFormKOM2) {

        const serverResponse = await editData(
          unitNo || "",
          5,
          {
            ...data,
            statusId: 1,
            updatedByName: `${user?.firstName} ${user?.lastName}`,
          },
          user?.PK || ""
        );

        response = serverResponse;

      }

      if (response.success) {
        toast.success("Draft saved successfully");

        if (!currentFormKOM2) {
          router.replace(permissions.link(
            unitNo || "",
            true
          ))
        }

        if (currentFormKOM2) {
          router.refresh();
        }
      } else {
        toast.error(response.message);
      }
      
    } catch (error) {
      console.error(error);
      toast.error("Error while saving the draft");
    }
  }, (err) => {
    console.log(err);
    toast.error("Missing required fields");
  });

  const cancelSubmission = async () => {
    setLoading(true);
    const response = await editData(
      unitNo || "",
      5,
      {
        ...currentFormKOM2,
        statusId: 0,
      },
      user?.PK || ""
    );

    if (response.success) {
      toast.success("Submission cancelled");
      router.refresh();
    } else {
      toast.error(response.message);
    }

    setLoading(false);
  } 

  const tarApprove = handleSubmit(async (data) => {

    if (!data.formFields.tarAcknowledgementDate || !data.formFields.tarName) {
      toast.error("Please fill the TAR name and date");
      return;
    }

    const response = await editData(
      unitNo || "",
      5,
      {
        ...data,
        statusId: 2,
      },
      user?.PK || ""
    )

    if (response.success)  {
      toast.success("Acknowledged successfully");
      router.refresh();
    }

    if (!response.success) {
      toast.error(response.message);
    }

  }, (err) => {
    console.log(err);
    toast.error("Missing required fields");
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
          {values.unitNumber}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit Name:
          </Box>
          {values.shopName}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Location:
          </Box>
          {values.floor}
        </Stack>
      </Stack>
      <Stack sx={{ typography: 'body2' }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Date:
          </Box>
          {/* {currentFormKOM2?.} */}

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
      rows={dataRow || []}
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
          <Field.DatePicker name="formFields.KOMDate" label=" KOM Date" disabled={!isEditable} />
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
            <Field.Checkbox
              name="formFields.checklist.archTenantManual"
              label="Design Criteria / Tenant Manual - ARCH"
              checked={values?.formFields?.checklist?.archTenantManual || false}
              disabled
            />
            {isReviser && <FormKOM2DownloadButton
                file={files.find(item => item.documentType === "archCritManual")?.downloadUrl || ""}
                onDownload={() => {
                  setValue("formFields.checklist.archTenantManual", true);
                }}
            />}
          </Box>

          <Box>
            <Field.Checkbox
              name="formFields.checklist.mepMatrix"
              label="Condition of Premises / MEP Matrix (refer to LOD)"
              checked={values?.formFields?.checklist?.mepMatrix || false}
              disabled
            />
            {isReviser && <FormKOM2DownloadButton
              file={files.find(item => item.documentType === "premisesMepMatrix")?.downloadUrl || ""}
              onDownload={() => {
                setValue("formFields.checklist.mepMatrix", true);
              }}
            />}
          </Box>

          <Box>
          <Field.Checkbox disabled
            name="formFields.checklist.archLOD"
            label="Architectural Lease Outline Diagram (LOD)"
            checked={values?.formFields?.checklist?.archLOD || false}
          />
            {isReviser && <FormKOM2DownloadButton
              file={currentFormKOM2?.uploads.find(item => item.field === "archLOD")?.downloadUrl || ""}
              onDownload={() => {
                setValue("formFields.checklist.archLOD", true);
              }}
            />}
            {isEditable && (
              <>
                
              </>
            )}
            
          </Box>

          <Box>
          <Field.Checkbox
            name="formFields.checklist.mepTenanManual"
            label="Design Criteria / Tenant Manual - MEP"
            disabled
            checked={values?.formFields?.checklist?.mepTenanManual || false}
          />
            {isReviser && <FormKOM2DownloadButton
              onDownload={() => {
                setValue("formFields.checklist.mepTenanManual", true);
              }} 
              file={files.find(item => item.documentType === "mepCritManual")?.downloadUrl || ""}
            />}

          </Box>

          <Box>
          <Field.Checkbox
            name="formFields.checklist.mepLOD"
            label="MEP Lease Outline Diagram (LOD)"
            disabled
            checked={values?.formFields?.checklist?.mepLOD || false}
          />
            {isReviser && <FormKOM2DownloadButton
              onDownload={() => {
                setValue("formFields.checklist.mepLOD", true);
              }}
              file={currentFormKOM2?.uploads.find(item => item.field === "mepLOD")?.downloadUrl || ""}
            />}
          </Box>

          <Box>
          <Field.Checkbox disabled
            name="formFields.checklist.archMepRequirements"
            label="Others - ARCH & MEP Mandatory Requirements"
            checked={values?.formFields?.checklist?.archMepRequirements || false}
          />
            {isReviser && <FormKOM2DownloadButton
              file={files.find(item => item.documentType === "othersMandatoryReq")?.downloadUrl || ""}
              onDownload={() => {
                setValue("formFields.checklist.archMepRequirements", true);
              }}
            />}
          </Box>

          <Box>
          <Field.Checkbox disabled
            name="formFields.checklist.logisticsManual"
            label="Logistic Manual - To Handover to Tenant's PM/Contractore at the time of Pre-Mobilization Meeting"
            checked={values?.formFields?.checklist?.logisticsManual || false}
          />
            {isReviser && <FormKOM2DownloadButton
              file={files.find(item => item.documentType === "logisticManual")?.downloadUrl || ""}
              onDownload={() => {
                setValue("formFields.checklist.logisticsManual", true);
              }}
            />}
          </Box>
        </Box>
        <Field.Text disabled={!isEditable} name="Overall Comment" label="Overall Comment" multiline />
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
          <Field.Text name="formFields.tarName" label="TAR" disabled={isEditor || currentFormKOM2?.statusId === 2} />

          <Field.DatePicker name="formFields.tarAcknowledgementDate" label="Acknowledgement Date" disabled={isEditor || currentFormKOM2?.statusId === 2} />
        </Box>
      </Stack>
    </Card>
  );

    const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" alignItems="flex-end" justifyContent="end" flexWrap="wrap">
        {isReviser && currentFormKOM2?.statusId === 1 && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="contained"
            type="button"
            onClick={tarApprove}
          >
            Acknowledge
          </LoadingButton>
        )}
        {isSubmmited && isEditor && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="outlined"
            type="button"
            loading={loading}
            onClick={cancelSubmission} 

          >
            Cancel Submission
          </LoadingButton>
        )}
        {!isSubmmited && isEditor && !isApproved &&  (
          <>
          <LoadingButton
          color="inherit"
          size="large"
          variant="outlined"
          type="button"
          loading={isSubmitting || loading}
          onClick={saveAsDraft}
        >
          Save as draft
        </LoadingButton>
        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting || loading}
          disabled={!isEditable || isSubmitting}
        >
          {!currentFormKOM2 ? 'Submit' : 'Save changes'}
        </LoadingButton>
        </>
      )}
      </Stack>
    </Box>
  );

  if (isReviser && currentFormKOM2?.statusId === 0) return (
    <NoAccess />
  )

  return (
    <>
      <Form methods={methods} onSubmit={onSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <DisplayStatus
            message={currentFormKOM2?.reviewerComments || ""}
            statusId={currentFormKOM2?.statusId || 0}
            upload={
              currentFormKOM2?.reviewerUploads && currentFormKOM2?.reviewerUploads.length > 0 ? {
                fileName: currentFormKOM2?.reviewerUploads[0].fileName,
                downloadUrl: currentFormKOM2?.reviewerUploads[0].downloadUrl,
              } : undefined
            }
          />
          <Card>
            <CardHeader title="Unit Details" subheader={isMobile && "MOM"} sx={{ mb: 3 }} />
            <Divider />
            {renderUnitDetails}
            <Divider sx={{ borderStyle: 'dashed' }} />
            {renderDataGrid}
          </Card>
          {renderAcknowledgementReceipt}
          {isReviser && renderConfirmation}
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
      <NewMeeting
        open={addEditMeetingList.value}
        onClose={addEditMeetingList.onFalse}
        onEditCreate={addRow}
      />
    </>
  );
}
