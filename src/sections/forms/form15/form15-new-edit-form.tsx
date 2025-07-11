import { useEffect, useMemo, useState } from 'react';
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
  gridColumnLookupSelector,
} from '@mui/x-data-grid';

// routes
import { paths } from 'src/routes/paths';
import { useRouter, usePathname } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import { Form15Schema, type IForm15 } from 'src/types/forms/form15';
import NewItemDialog from './form15-new-item-dialog';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import useIsMobile from 'src/hooks/use-mobile';
import { zodResolver } from '@hookform/resolvers/zod';
import { FORMFLOW } from 'src/types/forms/form-names';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import DisplayStatus from '../confirmation-modal/display-status';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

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
    field: 'reinspectionDate',
    headerName: 'Re-Inspection Date',
    filterable: true,
    // renderCell: (params) => <RenderCellStatus params={params} />,
  },
  // {
  //   field: 'actions',
  //   type: 'actions',
  //   disableColumnMenu: true,
  //   sortable: false,
  //   filterable: false,
  //   align: 'right',
  //   headerAlign: 'right',
  //   getActions: () => [
  //     <GridActionsCellItem label="View" showInMenu icon={<Iconify icon="solar:eye-bold" />} />,
  //     <GridActionsCellItem label="Edit" showInMenu icon={<Iconify icon="solar:pen-bold" />} />,
  //     <GridActionsCellItem
  //       label="Delete"
  //       showInMenu
  //       icon={<Iconify icon="solar:trash-bin-trash-bold" />}
  //     />,
  //   ],
  // },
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
  const [signatureModal, setSignatureModal] = useState(false);

  const defaultValues = useMemo(() => currentForm15, [currentForm15]);

  const methods = useForm({
    resolver: zodResolver(Form15Schema),
    defaultValues,
    // resolver: zodResolver(Form14Schema),
    // defaultValues
  });

  // access control section
  const { categories } = useCategoryStore();
  const { user } = useAuthContext();
  const permissions = FORMFLOW['24'];
  const isEditor = permissions.submitter.some((role) => role === user?.role);
  const isApprover = permissions.reviewer?.some((role) => role === user?.role);
  const isSubmited = currentForm15?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm15?.statusId,
  });
  const isApproved = currentForm15?.statusId === 2;
  const [loading, setLoading] = useState(false);
  const [reviewerModalOpen, setReviewModalOpen] = useState(false);

  const {
    reset,
    watch,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm15) {
          const data = await setBaseData(unitNo || '', 24);

          console.info('BASE DATA', data);

          const findCategory = categories.find((category) => category.id === data.categoryId);
          const findSubCategory = categories.find((category) => category.id === data.subcategoryId);

          reset({
            // ...values,
            ...data,
            categoryName: findCategory?.name || '',
            subcategoryName: findSubCategory?.name || '',
          });
        }
      };

      fetchData();
    }
  }, [categories]);

  const router = useRouter();

  const pathName = usePathname();

  const saveAsDraft = async () => {
    const data = values;

    setLoading(true);

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm15) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
        });

        response = serverResponse;
      }

      if (currentForm15) {
        const serverResponse = await editData(
          unitNo || '',
          24,
          {
            ...data,
            statusId: 0,
          },
          user?.PK || ''
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        if (!currentForm15) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm15) {
          router.refresh();
        }
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Error while saving the draft');
    }

    setLoading(false);
  };

  const onSubmit = handleSubmit(
    async (data) => {
      try {
        let response = {
          success: false,
          message: '',
        };

        if (!currentForm15) {
          const serverResponse = await saveData(
            {
              ...data,
              createdBy: user?.PK || '',
              createdByName: `${user?.firstName} ${user?.lastName}`,
              statusId: 1,
            },
            [],
            [],
            [
              {
                id: uuidv4(),
                name: `${user?.firstName} ${user?.lastName}`,
                field: `Submitter (${user?.role})`,
                userId: user?.PK || '',
                dateSigned: new Date().toISOString(),
              },
            ]
          );

          response = serverResponse;
        }
        if (currentForm15) {
          const serverResponse = await editData(
            unitNo || '',
            24,
            {
              ...data,
              statusId: 1,
            },
            user?.PK || '',
            [],
            [],
            [
              {
                id: uuidv4(),
                name: `${user?.firstName} ${user?.lastName}`,
                field: `Submitter (${user?.role})`,
                userId: user?.PK || '',
                dateSigned: new Date().toISOString(),
              },
            ]
          );
          response = serverResponse;
        }
        if (response.success) {
          toast.success('Form submitted successfully');

          if (!currentForm15) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm15) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        console.log(error);
        toast.error('Error while submitting the form');
      }
    },
    (err) => {
      console.log(err);
      toast.error('Missing required fields');
    }
  );

  const cancelSubmission = async () => {
    setLoading(true);
    const response = await editData(
      unitNo || '' || '',
      24,
      {
        ...currentForm15,
        statusId: 0,
        signatures: [],
      },
      user?.PK || ''
    );

    if (response.success) {
      toast.success('Submission cancelled');
      router.refresh();
    } else {
      toast.error(response.message);
    }

    setLoading(false);
  };

  const handleDelete = () => {
    if (selectedRowIds.length === 0) {
      toast.error('No items selected for deletion');
      return;
    }

    const currentItems = values?.formFields?.inspectionItems || [];
    const updatedItems = currentItems.filter(
      (item) => item.id !== undefined && !selectedRowIds.includes(item.id as any)
    );

    setValue('formFields.inspectionItems', updatedItems);
    confirmDeleteRows.onFalse();
    setSelectedRowIds([]);
    toast.success('Selected items deleted successfully');
  };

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
          {values?.unitNumber}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit Name:
          </Box>
          {values?.shopName}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Location:
          </Box>
          {values?.floor}
        </Stack>
      </Stack>
      <Stack sx={{ typography: 'body2' }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Date:
          </Box>
          {/* {currentForm15?.metaData.dateCreated} */}
        </Stack>
      </Stack>
    </Box>
  );

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={values?.formFields?.inspectionItems || []}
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
                    disabled={!isEditable}
                  >
                    Add
                  </Button>

                  {!!selectedRowIds.length && (
                    <Button
                      size="small"
                      startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                      color="error"
                      disabled={!isEditable}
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

  const renderApproval = (
    <Card>
      <CardHeader title="Overall Status" sx={{ mb: 3 }} />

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

        <Field.Checkbox
          disabled={isApproved}
          name="fields.remarksChecklist1"
          label="Complies with approved design"
        />

        <Field.Checkbox disabled={isApproved} name="fields.remarksChecklist2" label="Others:" />
        <Field.Text
          disabled={isApproved}
          name="fields.othersComments"
          label="Others"
          multiline
          rows={1}
        />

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

          <Field.DatePicker
            name="fields.tarAcknowledgementDate"
            label="Acknowledgement Date"
            disabled={isApproved}
          />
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

          <Field.DatePicker
            name="fields.rddAcknowledgementDate"
            label="Acknowledgement Date"
            disabled={isApproved}
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm15?.signatures || []} />
        <Signature
          noChild
          isOpen={signatureModal}
          formMode
          onOpenChange={setSignatureModal}
          submitAction={() => {
            onSubmit();
          }}
        />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" alignItems="flex-end" justifyContent="end" flexWrap="wrap">
        {isApprover && (currentForm15?.statusId === 1 || currentForm15?.statusId === 5) && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="contained"
            type="button"
            onClick={() => {
              setReviewModalOpen(true);
            }}
          >
            Approve
          </LoadingButton>
        )}
        {isSubmited && isEditor && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="contained"
            type="button"
            loading={loading}
            onClick={cancelSubmission}
          >
            Cancel Submission
          </LoadingButton>
        )}
        {!isSubmited && isEditor && !isApproved && (
          <>
            <LoadingButton
              color="inherit"
              size="large"
              variant="contained"
              type="button"
              loading={isSubmitting || loading}
              onClick={saveAsDraft}
              disabled={!isEditable || isSubmitting}
            >
              Save as draft
            </LoadingButton>
            <LoadingButton
              type="button"
              variant="contained"
              size="large"
              loading={isSubmitting || loading}
              disabled={!isEditable || isSubmitting}
              onClick={() => {
                setSignatureModal(true);
              }}
            >
              {!currentForm15 ? 'Submit' : 'Save changes'}
            </LoadingButton>
          </>
        )}
        {isApproved && (
          <LoadingButton
            size="large"
            variant="contained"
            color="primary"
            onClick={() => router.push(`${pathName}/extract`)}
          >
            Extract
          </LoadingButton>
        )}
      </Stack>
    </Box>
  );

  return (
    <>
      {currentForm15 && <VersionList formNumber={24} unitId={unitNo || ''} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <SubmittedAlert
            statusId={currentForm15?.statusId || 0}
            formNumber={24}
            isEditor={isEditor}
          />
          <DisplayStatus
            statusId={currentForm15?.statusId || 0}
            message={currentForm15?.reviewerComments || ''}
            upload={
              currentForm15?.reviewerUploads && currentForm15?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm15?.reviewerUploads[0].fileName,
                    downloadUrl: currentForm15?.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <Card>
            <CardHeader
              title="Unit Details"
              subheader={isMobile && 'ARCHITECTURAL INSPECTION REPORT'}
              sx={{ mb: 3 }}
            />

            {renderUnitDetails}
            <Divider sx={{ borderStyle: 'dashed' }} />
            {renderDataGrid}
          </Card>
          {renderSignature}
          {/* {renderApproval} */}
          {renderActions}
        </Box>
      </Form>
      <CommentStatusModal
        open={reviewerModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={24}
        unitId={unitNo || ''}
        data={currentForm15}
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
        action={
          <Button color="error" onClick={handleDelete}>
            Delete
          </Button>
        }
      />
      <NewItemDialog
        open={addEditSnagList.value}
        onClose={addEditSnagList.onFalse}
        onEditCreate={(item) => {
          const currentItems = values?.formFields?.inspectionItems || [];
          // Edit existing item
          // Add new item
          setValue('formFields.inspectionItems', [...currentItems, { ...item }]);
          addEditSnagList.onFalse();
        }}
        newId={0}
      />
    </>
  );
}
