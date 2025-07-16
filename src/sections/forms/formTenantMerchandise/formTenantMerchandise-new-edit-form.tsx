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
import { useRouter, usePathname, useSearchParams } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import DATA from '@units/GF-09/FORM01.json';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import {
  TenantMerchandiseItem,
  TenantMerchandiseSchema,
  TenantMerchandiseSchemaType,
  type ITenantMerchandise,
} from 'src/types/forms/formTenantMerchandise';
import NewMerchandiseDialog from './formTenantMerchandise-new-item-dialog';
import useIsMobile from 'src/hooks/use-mobile';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import VersionList from 'src/components/version-list/version-list';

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
    field: 'fileReference',
    headerName: 'Photo Reference',
    // flex: 1,
    minWidth: 200,
    filterable: false,
    // renderCell: (params) => <RenderCellPhotoRef params={params} />,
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
    field: 'merchandiseName',
    headerName: 'Merchandise Name',
    minWidth: 200,
    filterable: false,
    hideable: false,
  },
  {
    field: 'merchandiseDescription',
    headerName: 'Merchandise Description',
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
  currentFormTenantMerchandise?: TenantMerchandiseSchemaType;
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
  const params = useSearchParams();

  const { categories } = useCategoryStore();
  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [toDelete, setToDelete] = useState<string[]>([]);
  const { user } = useAuthContext();
  const isSubmitted = currentFormTenantMerchandise?.statusId === 1;
  const isApproved = currentFormTenantMerchandise?.statusId === 2;
  const permissions = FORMFLOW['29'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentFormTenantMerchandise?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm({
    resolver: zodResolver(TenantMerchandiseSchema),
    defaultValues: currentFormTenantMerchandise,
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
        if (!currentFormTenantMerchandise) {
          const data = await setBaseData(unitNo || '', 29);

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

      const uploadList = data.formFields.merchandiseList?.filter(
        (item) => typeof item.fileReference !== 'string'
      );

      if (!currentFormTenantMerchandise) {
        const serverResponse = await saveData(
          {
            ...data,
            formFields: {
              merchandiseList: data.formFields.merchandiseList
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

      if (currentFormTenantMerchandise) {
        const serverResponse = await editData(
          unitNo || '',
          29,
          {
            ...data,
            formFields: {
              merchandiseList: data.formFields.merchandiseList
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

        if (!currentFormTenantMerchandise) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentFormTenantMerchandise) {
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

        const uploadList = data.formFields.merchandiseList?.filter(
          (item) => typeof item.fileReference !== 'string'
        );
        if (!currentFormTenantMerchandise) {
          // create upload list

          const serverResponse = await saveData(
            {
              ...data,
              formFields: {
                merchandiseList: data.formFields.merchandiseList?.map((item) => {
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

        if (currentFormTenantMerchandise) {
          const serverResponse = await editData(
            unitNo || '',
            29,
            {
              ...data,
              formFields: {
                merchandiseList: data.formFields.merchandiseList?.map((item) => {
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

          if (!currentFormTenantMerchandise) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentFormTenantMerchandise) {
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
      29,
      {
        ...currentFormTenantMerchandise,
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
    if (currentFormTenantMerchandise) {
      selectedRowIds.forEach((id) => {
        let deleteKeys: string[] = [];

        const findKey = currentFormTenantMerchandise.uploads?.find((upload) => upload.field === id);

        if (findKey) {
          deleteKeys.push(findKey.field);
        }
        setToDelete(deleteKeys);
      });
    }

    const newMaterialList = values.formFields?.merchandiseList?.filter(
      (item) => !selectedRowIds.includes(item.id || '')
    );
    setValue('formFields.merchandiseList', newMaterialList);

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
          {values?.createdAt
            ? new Date(values?.createdAt).toLocaleDateString()
            : new Date().toLocaleDateString()}
        </Stack>
      </Stack>
    </Box>
  );

  const renderRows = useMemo<TenantMerchandiseItem[]>(() => {
    return (
      values.formFields?.merchandiseList?.map((item, index) => {
        if (typeof item.fileReference === 'string') {
          const uploadRefrence = currentFormTenantMerchandise?.uploads?.find(
            (upload) => upload.field === item.fileReference
          );

          return {
            id: item.id || index.toString(),
            merchandiseName: item.merchandiseName,
            merchandiseDescription: item.merchandiseDescription,
            fileReference: uploadRefrence?.downloadUrl || '',
            status: item.status || 'OPEN',
          };
        }

        return {
          id: item.id || index.toString(),
          merchandiseDescription: item.merchandiseDescription,
          merchandiseName: item.merchandiseName,
          fileReference: item.fileReference || '',
          status: item.status,
        };
      }) || []
    );
  }, [values.formFields?.merchandiseList, values?.uploads]);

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
                    onClick={addEditMerchandiseList.onTrue}
                    disabled={!isEditable}
                  >
                    Add
                  </Button>

                  {!!selectedRowIds.length && (
                    <Button
                      size="small"
                      disabled={!isEditable}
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
        <SignatureCard signatures={currentFormTenantMerchandise?.signatures || []} />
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
          (currentFormTenantMerchandise?.statusId === 1 ||
            currentFormTenantMerchandise?.statusId === 5) && (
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
              type="submit"
              variant="contained"
              size="large"
              loading={isSubmitting}
              disabled={!isEditable || isSubmitting}
            >
              {!currentFormTenantMerchandise ? 'Submit' : 'Save changes'}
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
      {currentFormTenantMerchandise && <VersionList formNumber={29} unitId={unitNo || ''} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Card>
          <CardHeader title="Unit Details" subheader={isMobile && 'Tenant Merchandise List'} />
          {renderUnitDetails}
          <Divider sx={{ borderStyle: 'dashed' }} />
          {renderDataGrid}
        </Card>
        {renderSignature}
        {renderActions}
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
      <NewMerchandiseDialog
        open={addEditMerchandiseList.value}
        onClose={addEditMerchandiseList.onFalse}
        onEditCreate={(data) => {
          const updatedList = [
            ...(values.formFields?.merchandiseList || []),
            {
              ...data,
            },
          ];

          setValue('formFields.merchandiseList', updatedList);
        }}
        newId={0}
      />
    </>
  );
}
