import { SetFormDefaultValues } from 'src/types/forms/form';
import {
  type IFormCivilDefenseNOC,
  FormCivilDefenseNOCSchema,
  type FormCivilDefenseNOCSchemaType,
} from 'src/types/forms/formCivilDefenseNOC';

import { useMemo, useCallback, useState, useEffect } from 'react';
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
import { useRouter, usePathname, useSearchParams } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Button } from '@mui/material';
import FormInformation from '../shared/FormInformation';
import DisplayStatus from '../confirmation-modal/display-status';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import { FORMFLOW } from 'src/types/forms/form-names';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import FileViwer from 'src/components/file-viewer/file-viewer';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentFormCivilDefenseNOC?: IFormCivilDefenseNOC;
  unitNo?: string;
};

export default function FormCivilDefenseNewEditForm({ currentFormCivilDefenseNOC, unitNo }: Props) {
  const permissions = FORMFLOW['20'];
  const params = useSearchParams();

  const { categories } = useCategoryStore();
  const { user } = useAuthContext();

  const isApproved = currentFormCivilDefenseNOC?.statusId === 2;
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isSubmitted = currentFormCivilDefenseNOC?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentFormCivilDefenseNOC?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });
  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [toDelete, setToDelete] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [signatureModal, setSignatureModal] = useState(false);

  const defaultValues = useMemo(() => currentFormCivilDefenseNOC, [currentFormCivilDefenseNOC]);

  const methods = useForm<FormCivilDefenseNOCSchemaType>({
    resolver: zodResolver(FormCivilDefenseNOCSchema),
    defaultValues,
  });

  const router = useRouter();

  const pathName = usePathname();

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
        if (!currentFormCivilDefenseNOC) {
          const data = await setBaseData(unitNo || '', 20);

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

  const handleDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prevFiles) => [...prevFiles, ...acceptedFiles]);
    // const currentFiles = getValues('photoReference') || [];
    // setValue('photoReference', [...currentFiles, ...newFiles], { shouldValidate: true });
  }, []);

  const handleRemoveFile = useCallback((file: File | string) => {
    if (typeof file !== 'string') {
      setFiles((prevFiles) => prevFiles.filter((f) => f.name !== file.name));
    }
  }, []);

  const saveAsDraft = async () => {
    const data = values;

    setLoading(true);

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentFormCivilDefenseNOC) {
        const serverResponse = await saveData(
          {
            ...data,
            statusId: 0,
          },
          files.map((file) => ({
            field: 'files',
            file,
          }))
        );

        response = serverResponse;
      }

      if (currentFormCivilDefenseNOC) {
        const serverResponse = await editData(
          unitNo || '',
          20,
          {
            ...data,
            statusId: 0,
          },
          user?.PK || '',
          files.map((file) => ({
            field: 'files',
            file,
          })),
          toDelete
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        setToDelete([]);
        setFiles([]);

        if (!currentFormCivilDefenseNOC) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentFormCivilDefenseNOC) {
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

        if (!currentFormCivilDefenseNOC) {
          const serverResponse = await saveData(
            {
              ...data,
              // TODO: check if statusId should be 1 or 2
              statusId: 1,
            },
            files.map((file) => ({
              field: 'files',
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

          response = serverResponse;
        }

        if (currentFormCivilDefenseNOC) {
          const serverResponse = await editData(
            unitNo || '',
            20,
            {
              ...data,
              statusId: 1,
            },
            user?.PK || '',
            files.map((file) => ({
              field: 'files',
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

          response = serverResponse;
        }

        if (response.success) {
          toast.success('Form submitted successfully');

          setToDelete([]);
          setFiles([]);

          if (!currentFormCivilDefenseNOC) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentFormCivilDefenseNOC) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
        // toast.success(currentFormCivilDefenseNOC ? 'Edit Success!' : 'Create Success!');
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
      unitNo || '',
      20,
      {
        ...currentFormCivilDefenseNOC,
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

  const renderCivilDefenseNOC = (
    <Card>
      <CardHeader title="CIVIL DEFENSE NOC" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Photo Reference</Typography>
          {isEditable && (
            <Field.Upload
              name="photoReference"
              multiple
              value={files}
              onDrop={handleDrop}
              onRemove={handleRemoveFile}
            />
          )}
          <FileViwer
            files={currentFormCivilDefenseNOC?.uploads || []}
            onChange={setToDelete}
            edit={isEditable}
          />
        </Stack>

        <Divider />

        <Field.Text name="formFields.comment" label="Comments/Remarks" disabled={!isEditable} />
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
        <SignatureCard signatures={currentFormCivilDefenseNOC?.signatures || []} />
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
        {isApprover &&
          (currentFormCivilDefenseNOC?.statusId === 1 ||
            currentFormCivilDefenseNOC?.statusId === 5) && (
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
              {!currentFormCivilDefenseNOC ? 'Submit' : 'Save changes'}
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
      {currentFormCivilDefenseNOC && <VersionList formNumber={20} unitId={unitNo ?? ''} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          {/* {renderLease} */}
          <DisplayStatus
            statusId={currentFormCivilDefenseNOC?.statusId || 0}
            message={currentFormCivilDefenseNOC?.reviewerComments || ''}
            upload={
              currentFormCivilDefenseNOC?.reviewerUploads &&
              currentFormCivilDefenseNOC.reviewerUploads.length > 0
                ? {
                    fileName: currentFormCivilDefenseNOC.reviewerUploads[0].fileName,
                    downloadUrl: currentFormCivilDefenseNOC.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentFormCivilDefenseNOC?.statusId || 0}
            formNumber={20}
            isEditor={isEditor}
          />
          <FormInformation nonPtlf isApproved categoryList={categories} />
          {renderCivilDefenseNOC}
          {/* {renderRDDComments}  */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={18}
        unitId={unitNo || ''}
        data={currentFormCivilDefenseNOC}
      />
    </>
  );
}
