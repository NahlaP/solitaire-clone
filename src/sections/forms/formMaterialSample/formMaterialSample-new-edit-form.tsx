import { useEffect, useMemo, useState } from 'react';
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
import { useRouter, usePathname } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import {
  materialListItem,
  MaterialSampleFormSchema,
  MaterialSampleFormSchemaType,
  type IMaterialSample,
} from 'src/types/forms/formMaterialSample';
import NewMaterialDialog from './formMaterialSample-new-item-dialog';
import useIsMobile from 'src/hooks/use-mobile';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCategoryStore } from 'src/store/useCategories';
import { editData, saveData, setBaseData } from 'src/lib/api';
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { dataGrid } from 'src/theme/core/components/mui-x-data-grid';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import ShowComment from '../confirmation-modal/show-comment';
import DisplayStatus from '../confirmation-modal/display-status';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { sign } from 'crypto';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

// const MATERIAL_LIST_MOCK = [
//   {
//     id: 1,
//     photoReference: [],
//     material: 'Material Description 01',
//     uploadDate: Date(),
//     status: 'New',
//   },
//   {
//     id: 2,
//     photoReference: [],
//     material: 'Material Description 02',
//     uploadDate: Date(),
//     status: 'Approved',
//   },
//   {
//     id: 3,
//     photoReference: [],
//     material: 'Material Description 03',
//     uploadDate: Date(),
//     status: 'New',
//   },
//   {
//     id: 4,
//     photoReference: [],
//     material: 'Material Description 04',
//     uploadDate: Date(),
//     status: 'Approved',
//   },
//   {
//     id: 5,
//     photoReference: [],
//     material: 'Material Description 05',
//     uploadDate: Date(),
//     status: 'New',
//   },
// ];

const columns: GridColDef<materialListItem>[] = [
  {
    field: 'photoReference',
    headerName: 'Photo Reference',
    flex: 1,
    minWidth: 160,
    filterable: false,
    renderCell: ({ row }) => {
      const value = row.photoReference;
      if (value instanceof File && value.type.startsWith('image/')) {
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
      if (value instanceof File) {
        return <span>{value.name}</span>;
      }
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
    field: 'materialName',
    headerName: 'material',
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
      // <GridActionsCellItem label="View" showInMenu icon={<Iconify icon="solar:eye-bold" />} />,
      // <GridActionsCellItem label="Edit" showInMenu icon={<Iconify icon="solar:pen-bold" />} />,
      // <GridActionsCellItem
      //   label="Delete"
      //   showInMenu
      //   icon={<Iconify icon="solar:trash-bin-trash-bold" />}
      // />,
    ],
  },
];

type Props = {
  currentFormMaterialSample?: IMaterialSample;
  unitNo?: string;
};

export default function FormMaterialSampleNewEditForm({
  currentFormMaterialSample,
  unitNo,
}: Props) {
  const { categories } = useCategoryStore();

  const isMobile = useIsMobile();
  const confirmDeleteRows = useBoolean();
  const addEditMaterialList = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);
  const [toDelete, setToDelete] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const isSubmitted = currentFormMaterialSample?.statusId === 1;
  const isApproved = currentFormMaterialSample?.statusId === 2;
  const permissions = FORMFLOW['11'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentFormMaterialSample?.statusId,
  });
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm<MaterialSampleFormSchemaType>({
    resolver: zodResolver(MaterialSampleFormSchema),
    defaultValues: currentFormMaterialSample,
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

  const values = watch();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentFormMaterialSample) {
          const data = await setBaseData(unitNo || '', 11);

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

      const uploadList = data.formFields.materialList.filter(
        (item) => typeof item.photoReference !== 'string'
      );

      if (!currentFormMaterialSample) {
        const serverResponse = await saveData(
          {
            ...data,
            formFields: {
              materialList: data.formFields.materialList
                .filter((item) => item.photoReference)
                .map((item) => {
                  if (typeof item.photoReference !== 'string')
                    return {
                      ...item,
                      photoReference: item.id || '',
                    };

                  return item;
                }),
            },
            statusId: 0,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          },
          uploadList.map((item) => ({
            field: item.id || '',
            file: item.photoReference as File,
          }))
        );

        response = serverResponse;
      }

      if (currentFormMaterialSample) {
        const serverResponse = await editData(
          unitNo || '',
          11,
          {
            ...data,
            formFields: {
              materialList: data.formFields.materialList
                .filter((item) => item.photoReference)
                .map((item) => {
                  if (typeof item.photoReference !== 'string')
                    return {
                      ...item,
                      photoReference: item.id || '',
                    };

                  return item;
                }),
            },
            statusId: 0,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          },
          user?.PK || '',
          uploadList.map((item) => ({
            field: item.id || '',
            file: item.photoReference as File,
          })),
          toDelete
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        setToDelete([]);

        if (!currentFormMaterialSample) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentFormMaterialSample) {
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

        const uploadList = data.formFields.materialList.filter(
          (item) => typeof item.photoReference !== 'string'
        );
        if (!currentFormMaterialSample) {
          // create upload list

          const serverResponse = await saveData(
            {
              ...data,
              formFields: {
                materialList: data.formFields.materialList.map((item) => {
                  if (typeof item.photoReference !== 'string')
                    return {
                      ...item,
                      photoReference: item.id || '',
                    };

                  return item;
                }),
              },
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            uploadList.map((item) => ({
              field: item.id || '',
              file: item.photoReference as File,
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

        if (currentFormMaterialSample) {
          const serverResponse = await editData(
            unitNo || '',
            11,
            {
              ...data,
              formFields: {
                materialList: data.formFields.materialList.map((item) => {
                  if (typeof item.photoReference !== 'string')
                    return {
                      ...item,
                      photoReference: item.id || '',
                    };

                  return item;
                }),
              },
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            user?.PK || '',
            uploadList.map((item) => ({
              field: item.id || '',
              file: item.photoReference as File,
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
          if (!currentFormMaterialSample) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentFormMaterialSample) {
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
      11,
      {
        ...currentFormMaterialSample,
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

  const handleDeleteRows = () => {
    if (currentFormMaterialSample) {
      selectedRowIds.forEach((id) => {
        let deleteKeys: string[] = [];

        const findKey = currentFormMaterialSample.uploads.find((upload) => upload.field === id);

        if (findKey) {
          deleteKeys.push(findKey.field);
        }
        setToDelete(deleteKeys);
      });
    }

    const newMaterialList = values.formFields?.materialList?.filter(
      (item) => !selectedRowIds.includes(item.id || '')
    );
    setValue('formFields.materialList', newMaterialList);

    confirmDeleteRows.onFalse();
  };

  const renderRows = useMemo(() => {
    return (
      values.formFields?.materialList?.map((item, index) => {
        if (typeof item.photoReference === 'string') {
          const uploadRefrence = currentFormMaterialSample?.uploads?.find(
            (upload) => upload.field === item.photoReference
          );

          return {
            id: item.id || index.toString(),
            materialName: item.materialName,
            itemDescription: item.itemDescription,
            photoReference: uploadRefrence?.downloadUrl || '',
            uploadDate: item.uploadDate,
            status: item.status,
          };
        }

        return {
          id: item.id || index.toString(),
          materialName: item.materialName,
          itemDescription: item.itemDescription,
          photoReference: item.photoReference,
          uploadDate: item.uploadDate,
          status: item.status,
        };
      }) || []
    );
  }, [values.formFields?.materialList, values?.uploads]);

  const renderUnitDetails = (
    <Box
      display="grid"
      gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
      sx={{ m: 4 }}
    >
      <Stack spacing={1.5} sx={{ typography: 'body2', mb: 1.5 }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit No:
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
          {new Date().toLocaleDateString()}
        </Stack>
      </Stack>
    </Box>
  );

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
                <Typography variant="h6">Material List</Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    startIcon={<Iconify icon="mingcute:add-line" />}
                    onClick={addEditMaterialList.onTrue}
                    disabled={!isEditable}
                  >
                    Add
                  </Button>

                  {!!selectedRowIds.length && isEditor && (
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

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentFormMaterialSample?.signatures || []} />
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
        {isApprover &&
          (currentFormMaterialSample?.statusId === 1 ||
            currentFormMaterialSample?.statusId === 5) && (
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
              {!currentFormMaterialSample ? 'Submit' : 'Save changes'}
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
      {currentFormMaterialSample && <VersionList unitId={unitNo || ''} formNumber={11} />}
      <DisplayStatus
        statusId={currentFormMaterialSample?.statusId || 0}
        message={currentFormMaterialSample?.reviewerComments || ''}
        upload={
          currentFormMaterialSample?.reviewerUploads &&
          currentFormMaterialSample.reviewerUploads.length > 0
            ? {
                fileName: currentFormMaterialSample?.reviewerUploads[0].fileName,
                downloadUrl: currentFormMaterialSample?.reviewerUploads[0].downloadUrl,
              }
            : undefined
        }
      />
      <SubmittedAlert
        statusId={currentFormMaterialSample?.statusId || 0}
        formNumber={11}
        isEditor={isEditor}
      />
      <Form methods={methods} onSubmit={onSubmit}>
        <Card sx={{ my: 3 }}>
          <CardHeader title="Unit Details" subheader={isMobile && 'Material Samples List'} />
          {renderUnitDetails}
          <Divider sx={{ borderStyle: 'dashed' }} />
          {renderDataGrid}
        </Card>
        {renderSignature}
        {renderActions}
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        unitId={unitNo || ''}
        formNumber={11}
        data={currentFormMaterialSample}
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
          <Button color="error" onClick={handleDeleteRows}>
            Delete
          </Button>
        }
      />
      <NewMaterialDialog
        open={addEditMaterialList.value}
        onClose={addEditMaterialList.onFalse}
        onEditCreate={(item) => {
          const newMaterialList = [...(values.formFields?.materialList || []), item];
          setValue('formFields.materialList', newMaterialList);
          addEditMaterialList.onFalse();
        }}
        newId={0}
      />
    </>
  );
}
