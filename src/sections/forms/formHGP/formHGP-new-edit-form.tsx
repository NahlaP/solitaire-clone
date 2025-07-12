import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IFormHGP, FormHGPSchema, type FormHGPSchemaType } from 'src/types/forms/formHGP';

import { useMemo, useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// mui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';

// routes
import { paths } from 'src/routes/paths';
import { useRouter, usePathname } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import FormInformation from '../shared/FormInformation';
import { getFiles } from 'src/utils/get-files';
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import FileViwer from 'src/components/file-viewer/file-viewer';
import { editData, saveData, setBaseData } from 'src/lib/api';
import { useCategoryStore } from 'src/store/useCategories';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';

const FILES = [];

type Props = {
  currentFormHGP?: IFormHGP;
  unitNo?: string;
};

export default function FormHGPNewEditForm({ currentFormHGP, unitNo }: Props) {
  const { categories } = useCategoryStore();
  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const permissions = FORMFLOW['13'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isSubmitted = currentFormHGP?.statusId === 1;
  const isApproved = currentFormHGP?.statusId === 2;
  const isUnderReview = currentFormHGP?.statusId === 5;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentFormHGP?.statusId,
  });
  const [files, setFiles] = useState<File[]>([]);
  const [toDelete, setToDelete] = useState<string[]>([]);
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm<FormHGPSchemaType>({
    resolver: zodResolver(FormHGPSchema),
    defaultValues: currentFormHGP,
  });

  const router = useRouter();

  const pathName = usePathname();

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
        if (!currentFormHGP) {
          const data = await setBaseData(unitNo || '', 13);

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

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      setFiles((prevFiles) => [...prevFiles, ...acceptedFiles]);
    },
    [setValue]
  );

  const handleRemoveFile = useCallback((file: File | string) => {
    if (typeof file !== 'string') {
      setFiles((prevFiles) => prevFiles.filter((f) => f.name !== file.name));
    }
  }, []);

  const saveAsDraft = async () => {
    const data = values;

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentFormHGP) {
        const serverResponse = await saveData(
          {
            ...data,
            statusId: 0,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          },
          files.map((file) => ({
            field: 'conceptDesign',
            file: file,
          }))
        );

        setFiles([]);

        response = serverResponse;
      }

      if (currentFormHGP) {
        const serverResponse = await editData(
          unitNo || '',
          13,
          {
            ...data,
            statusId: 0,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          },
          user?.PK || '',
          files.map((file) => ({
            field: 'conceptDesign',
            file: file,
          })),
          toDelete
        );

        setFiles([]);
        setToDelete([]);

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        if (!currentFormHGP) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentFormHGP) {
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
      if (
        files.length === 0 &&
        (!currentFormHGP || (currentFormHGP?.uploads && currentFormHGP?.uploads.length === 0))
      ) {
        toast.error('Please upload at least one file');
        return;
      }

      try {
        let response = {
          success: false,
          message: '',
        };

        if (!currentFormHGP) {
          const serverResponse = await saveData(
            {
              ...data,
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            files.map((file) => ({
              field: 'conceptDesign',
              file,
            })),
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

          setFiles([]);

          response = serverResponse;
        }

        if (currentFormHGP) {
          const serverResponse = await editData(
            unitNo || '',
            13,
            {
              ...data,
              statusId: 2,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            user?.PK || '',
            files.map((file) => ({
              field: 'conceptDesign',
              file,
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

          setFiles([]);
          setToDelete([]);

          response = serverResponse;
        }

        if (response.success) {
          toast.success('Form submitted successfully');

          if (!currentFormHGP) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentFormHGP) {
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
      13,
      {
        ...currentFormHGP,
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

  const renderLease = (
    <Card>
      <CardHeader title="Unit Details" subheader="Unit Information" sx={{ mb: 3 }} />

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

  const renderHoardingGraphics = (
    <Card>
      <CardHeader title="HOARDING GRAPHICS DESIGN" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack spacing={1.5}>
          {isEditable && <Typography variant="subtitle2">Photo Reference</Typography>}
          {isEditable && (
            <Field.Upload
              name="photoReference"
              multiple
              maxSize={3145728}
              value={files}
              onDrop={handleDrop}
              onRemove={handleRemoveFile}
            />
          )}

          {currentFormHGP?.uploads && currentFormHGP.uploads.length > 0 && (
            <Typography sx={{ mb: 0, mt: isEditable ? 2 : 0 }}>Existing Files</Typography>
          )}

          <FileViwer
            edit={isEditable}
            files={currentFormHGP?.uploads || []}
            onChange={setToDelete}
          />

          <Field.Text
            sx={{ mt: 4 }}
            multiline
            rows={4}
            name="formFields.conditions"
            label="Conditions"
            disabled={!isEditable}
          />

          {/* {currentFormHGP && (
            <iframe
              title="Photo Reference"
              src={currentFormHGP?.fields.photoReference + "#toolbar=0"}
              width="100%"
              height="500"
            />
          )} */}
        </Stack>
      </Stack>
    </Card>
  );

  const renderRDDComments = (
    <Card>
      <CardHeader title="RDD Comments" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="fields.rddComments" label="Comments/Remarks" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentFormHGP?.signatures || []} />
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
        {isApprover && (currentFormHGP?.statusId === 1 || currentFormHGP?.statusId === 5) && (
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
        {!isSubmitted && isEditor && !isApproved && !isUnderReview && (
          <>
            <LoadingButton
              color="inherit"
              size="large"
              variant="contained"
              type="button"
              loading={isSubmitting}
              onClick={saveAsDraft}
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
              {!currentFormHGP ? 'Submit' : 'Save changes'}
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
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <SubmittedAlert
            statusId={currentFormHGP?.statusId || 0}
            formNumber={6}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved
            nonPtlf
            description="HOARDING GRAPHICS AND PAYMENT"
            categoryList={categories}
          />
          {renderHoardingGraphics}
          {/* {renderRDDComments} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        unitId={unitNo || ''}
        formNumber={13}
        data={currentFormHGP}
      />
    </>
  );
}
