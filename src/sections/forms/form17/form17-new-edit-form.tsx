import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';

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
import { useRouter, usePathname, useSearchParams } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import { type IForm17 } from 'src/types/forms/form17';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';

// import NewItemDialog from './form17-new-item-dialog';
import useIsMobile from 'src/hooks/use-mobile';
import { Form16ItemType, Form16Schema, Form16SchemaType } from 'src/types/forms/form16';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import NewItemDialog from '../form16/form16-new-item-dialog';
import DisplayStatus from '../confirmation-modal/display-status';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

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
    field: 'fileReference',
    headerName: 'Photo Reference',
    flex: 1,
    minWidth: 160,
    filterable: false,
    renderCell: ({ row }) => {
      const value = row.fileReference;
      if (value instanceof File) {
        // Don't revoke here, just create a new URL each render
        const url = URL.createObjectURL(value);
        return (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'underline', color: '#1976d2' }}
            // onClick={() => setTimeout(() => URL.revokeObjectURL(url), 1000)}
          >
            {value.name}
          </a>
        );
      }
      // If it's a string and looks like an image URL
      if (typeof value === 'string' && value.match(/\.(jpeg|jpg|png|gif|webp)$/i)) {
        return (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'underline', color: '#1976d2' }}
          >
            {value}
          </a>
        );
      }
      // Otherwise, show file name or string as plain text

      if (typeof value === 'string') {
        return (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'underline', color: '#1976d2' }}
          >
            {value}
          </a>
        );
      }
      return null;
    },
  },
  {
    field: 'status',
    headerName: 'Status',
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
  currentForm17?: Form16SchemaType;
  unitNo?: string;
};

export default function Form17NewEditForm({ currentForm17, unitNo }: Props) {
  const isMobile = useIsMobile();
  const confirmDeleteRows = useBoolean();
  const addEditSnagList = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);
  const params = useSearchParams();

  const { categories } = useCategoryStore();
  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [toDelete, setToDelete] = useState<string[]>([]);
  const { user } = useAuthContext();
  const isSubmitted = currentForm17?.statusId === 1;
  const isApproved = currentForm17?.statusId === 2;
  const permissions = FORMFLOW['27'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm17?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm({
    resolver: zodResolver(Form16Schema),
    defaultValues: currentForm17,
  });

  const {
    reset,
    watch,
    getValues,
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
        if (!currentForm17) {
          const data = await setBaseData(unitNo || '', 27);

          const findCategory = categories.find((category) => category.id === data.categoryId);
          const findSubCategory = categories.find((category) => category.id === data.subcategoryId);

          reset({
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

    try {
      let response = {
        success: false,
        message: '',
      };

      const uploadList = data.formFields.archFinalSnagList?.filter(
        (item) => typeof item.fileReference !== 'string'
      );

      if (!currentForm17) {
        const serverResponse = await saveData(
          {
            ...data,
            formFields: {
              archFinalSnagList: data.formFields.archFinalSnagList
                ?.filter((item) => item.fileReference)
                .map((item) => {
                  if (typeof item.fileReference !== 'string')
                    return {
                      ...item,
                      fileReference: item.id || '',
                    };

                  return item;
                }),
            },
            statusId: 0,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          },
          uploadList?.map((item) => ({
            field: item.id || '',
            file: item.fileReference as File,
          }))
        );

        response = serverResponse;
      }

      if (currentForm17) {
        const serverResponse = await editData(
          unitNo || '',
          27,
          {
            ...data,
            formFields: {
              archFinalSnagList: data.formFields.archFinalSnagList
                ?.filter((item) => item.fileReference)
                .map((item) => {
                  if (typeof item.fileReference !== 'string')
                    return {
                      ...item,
                      fileReference: item.id || '',
                    };

                  return item;
                }),
            },
            // subcategoryId : "CATEGORY#1747567555729-6c06rta6",
            // categoryId: "CATEGORY#1747567405409-86la3901",
            statusId: 0,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          },
          user?.PK || '',
          uploadList?.map((item) => ({
            field: item.id || '',
            file: item.fileReference as File,
          })),
          toDelete
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');
        setToDelete([]);

        if (!currentForm17) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm17) {
          router.refresh();
        }
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Error while saving the draft');
    }
  };

  const onSubmit = handleSubmit(
    async (data) => {
      try {
        let response = {
          success: false,
          message: '',
        };

        const uploadList = data.formFields.archFinalSnagList?.filter(
          (item) => typeof item.fileReference !== 'string'
        );
        if (!currentForm17) {
          // create upload list

          const serverResponse = await saveData(
            {
              ...data,
              formFields: {
                archFinalSnagList: data.formFields.archFinalSnagList?.map((item) => {
                  if (typeof item.fileReference !== 'string')
                    return {
                      ...item,
                      fileReference: item.id || '',
                    };

                  return item;
                }),
              },
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            uploadList?.map((item) => ({
              field: item.id || '',
              file: item.fileReference as File,
            })),
            toDelete,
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

        if (currentForm17) {
          const serverResponse = await editData(
            unitNo || '',
            27,
            {
              ...data,
              formFields: {
                archFinalSnagList: data.formFields.archFinalSnagList?.map((item) => {
                  if (typeof item.fileReference !== 'string')
                    return {
                      ...item,
                      fileReference: item.id || '',
                    };

                  return item;
                }),
              },
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            user?.PK || '',
            uploadList?.map((item) => ({
              field: item.id || '',
              file: item.fileReference as File,
            })),
            toDelete,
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
          setToDelete([]);

          if (!currentForm17) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm17) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
        // toast.success(currentForm02 ? 'Edit Success!' : 'Create Success!');
      } catch (error) {
        console.log(error);
        toast.error('Error while submitting the form');
      }
    },
    (err) => {
      console.log(err);
      toast.error('Missing required formFields');
    }
  );

  const cancelSubmission = async () => {
    setLoading(true);
    const response = await editData(
      unitNo || '',
      27,
      {
        ...currentForm17,
        signatures: [],
        statusId: 0,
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

  const handleDeleteRows = () => {
    if (currentForm17) {
      selectedRowIds.forEach((id) => {
        let deleteKeys: string[] = [];

        const findKey = currentForm17.uploads?.find((upload) => upload.field === id);

        if (findKey) {
          deleteKeys.push(findKey.field);
        }
        setToDelete(deleteKeys);
      });
    }

    const newMaterialList = values.formFields?.archFinalSnagList?.filter(
      (item) => !selectedRowIds.includes(item.id || '')
    );
    setValue('formFields.archFinalSnagList', newMaterialList);

    confirmDeleteRows.onFalse();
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
          {values.unitNumber}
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
          {values?.createdAt
            ? new Date(values?.createdAt).toLocaleDateString()
            : new Date().toLocaleDateString()}
        </Stack>
      </Stack>
    </Box>
  );

  const renderRows = useMemo<Form16ItemType[]>(() => {
    return (
      values.formFields?.archFinalSnagList?.map((item, index) => {
        if (typeof item.fileReference === 'string') {
          const uploadRefrence = currentForm17?.uploads?.find(
            (upload) => upload.field === item.fileReference
          );

          return {
            id: item.id || index.toString(),
            itemDescription: item.itemDescription,
            fileReference: uploadRefrence?.downloadUrl || '',
            status: item.status || 'OPEN',
          };
        }

        return {
          id: item.id || index.toString(),
          itemDescription: item.itemDescription,
          fileReference: item.fileReference || '',
          status: item.status,
        };
      }) || []
    );
  }, [values.formFields?.archFinalSnagList, values?.uploads]);

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={renderRows}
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
                      onClick={confirmDeleteRows.onTrue}
                      disabled={!isEditable}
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
            value="Approved"
            disabled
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
            value={'Approved'}
            disabled
            options={['Approved', 'For Revision']}
          />

          <Field.DatePicker
            name="fields.rddDesignInspectionDate"
            label="Inspection Date"
            disabled
          />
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
          <Field.Text name="TARName" value={TAR_VALUE} label="TAR" disabled />
          <Field.Autocomplete
            name="ApprovalStatus"
            label="Approval Status"
            autoHighlight
            value="Approved"
            disabled
            options={['Approved', 'For Revision']}
          />

          <Field.DatePicker
            name="fields.tarAcknowledgementDate"
            label="Acknowledgement Date"
            disabled
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm17?.signatures || []} />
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
    <Box sx={{ width: '100%', mt: 4 }}>
      <Stack spacing={3} direction="row" alignItems="flex-end" justifyContent="end" flexWrap="wrap">
        {isApprover && (currentForm17?.statusId === 1 || currentForm17?.statusId === 5) && (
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
        {/* TODO - Uncomment after */}
        {isSubmitted && isEditor && (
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
        {!isSubmitted && isEditor && !isApproved && (
          <>
            <LoadingButton
              color="inherit"
              size="large"
              variant="contained"
              type="button"
              loading={isSubmitting}
              onClick={saveAsDraft}
              disabled={!isEditable || isSubmitting}
            >
              Save as draft
            </LoadingButton>
            <LoadingButton
              type="button"
              variant="contained"
              size="large"
              loading={isSubmitting}
              disabled={!isEditable || isSubmitting}
              onClick={() => {
                setSignatureModal(true);
              }}
            >
              {!currentForm17 ? 'Submit' : 'Save changes'}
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
      {currentForm17 && <VersionList unitId={unitNo || ''} formNumber={27} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <DisplayStatus
            statusId={currentForm17?.statusId || 0}
            message={currentForm17?.reviewerComments || ''}
            upload={
              currentForm17?.reviewerUploads && currentForm17?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm17?.reviewerUploads[0].fileName || '',
                    downloadUrl: currentForm17?.reviewerUploads[0].downloadUrl || '',
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm17?.statusId || 0}
            formNumber={27}
            isEditor={isEditor}
          />
          <Card>
            <CardHeader
              title="Unit Details"
              subheader={isMobile && 'MEP FINAL SNAG LIST'}
              sx={{ mb: 3 }}
            />

            {renderUnitDetails}
            <Divider sx={{ borderStyle: 'dashed' }} />
            {renderDataGrid}
          </Card>
          {/* {renderApproval} */}
          {renderSignature}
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
        action={
          <Button color="error" onClick={handleDeleteRows}>
            Delete
          </Button>
        }
      />
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={27}
        unitId={unitNo || ''}
        data={currentForm17}
      />
      <NewItemDialog
        open={addEditSnagList.value}
        onClose={addEditSnagList.onFalse}
        onEditCreate={(data) => {
          const updatedList = [
            ...(values.formFields?.archFinalSnagList || []),
            {
              ...data,
            },
          ];

          setValue('formFields.archFinalSnagList', updatedList);
        }}
        newId={0}
      />
    </>
  );
}
