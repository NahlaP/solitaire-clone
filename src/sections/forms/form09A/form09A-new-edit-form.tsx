import { useCallback, useEffect, useMemo, useState } from 'react';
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

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm09A, Form09ASchema, type Form09ASchemaType } from 'src/types/forms/form09A';
import UploadFile from '../shared/UploadFile';
import { RDD_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import FileViwer from 'src/components/file-viewer/file-viewer';
import StatusField from '../fields/status-field';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm09A?: IForm09A;
  unitNo?: string;
};

export default function Form09ANewEditForm({ currentForm09A, unitNo }: Props) {
  const { categories } = useCategoryStore();
  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const permissions = FORMFLOW['17'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isSubmitted = currentForm09A?.statusId === 1;
  const isApproved = currentForm09A?.statusId === 2;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm09A?.statusId,
  });
  const [signatureModal, setSignatureModal] = useState(false);

  const [files, setFiles] = useState<File[]>([]);
  const [toDelete, setToDelete] = useState<string[]>([]);

  const methods = useForm<Form09ASchemaType>({
    resolver: zodResolver(Form09ASchema),
    defaultValues: currentForm09A,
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

  const router = useRouter();

  const pathName = usePathname();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm09A) {
          const data = await setBaseData(unitNo || '', 17);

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

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm09A) {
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

      if (currentForm09A) {
        const serverResponse = await editData(
          unitNo || '',
          17,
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

        if (!currentForm09A) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm09A) {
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

        if (!currentForm09A) {
          const serverResponse = await saveData(
            {
              ...data,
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

        if (currentForm09A) {
          const serverResponse = await editData(
            unitNo || '',
            17,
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

          if (!currentForm09A) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm09A) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
        // toast.success(currentForm09A ? 'Edit Success!' : 'Create Success!');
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
      17,
      {
        ...currentForm09A,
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

  const renderNOC = (
    <Card>
      <CardHeader title="NOC to Proceed" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          For the Attention of: Landlord`s Representative - PM/FM/Mall Management
        </Typography>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          Dear Sir,
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          The tenant has appointed -Fitout Contractor Company Name- as the Main Contractor to
          undertake fit-out decoration works within the above mentioned tenant`s unit/ space.
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Our team, Retail Design & Delivery Department has conducted due diligence to permit the
          tenant`s authorized contractors and personnel to mobilise.
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Please find attached completed Pre-mobilization requirements FYI and reference.
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Requesting for your Acknowledgement and NOC for tenant`s fit-out work to proceed.
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Sincerely,
        </Typography>

        <Field.Text
          name="formFields.rddManagerName"
          label="RDD-Tenancy Delivery Manager"
          disabled={!isEditable}
        />
      </Stack>
    </Card>
  );

  const renderAcknowledgement = (
    <Card>
      <CardHeader title="Acknowledgement & NOC" sx={{ mb: 3 }} />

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
          <Field.Text
            disabled={!isEditable}
            name="formFields.landlordName"
            label="Landlord`s Representative-PM/FM/Mall Management"
          />

          <StatusField
            label="Status"
            name="formFields.landlordApprovalStatus"
            disabled={!isEditable}
          />
          {/* <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          /> */}

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.landlordApprovalDate"
            label="Approval Date"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          Note:
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          * This document is issued without any commitment by Lessor and subject to execution and
          compliance with the lease agreement signed by both parties.
        </Typography>
      </Stack>
    </Card>
  );

  const renderUploadFile = (
    <Card>
      <CardHeader title="Upload File" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        {isEditable && (
          <Field.Upload
            name="uploadFile"
            multiple
            // @ts-ignore
            accept={['*']}
            value={files}
            onDrop={handleDrop}
            onRemove={handleRemoveFile}
          />
        )}
        <FileViwer files={currentForm09A?.uploads || []} edit={isEditable} onChange={setToDelete} />
        {/* <UploadFile
          name="formFields.uploadFile"
          label="Email proof"
          setValue={setValue}
        /> */}
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm09A?.signatures || []} />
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
        {isApprover && (currentForm09A?.statusId === 1 || currentForm09A?.statusId === 5) && (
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
              {!currentForm09A ? 'Submit' : 'Save changes'}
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
      {currentForm09A && <VersionList unitId={unitNo || ''} formNumber={17} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <SubmittedAlert
            statusId={currentForm09A?.statusId || 0}
            formNumber={17}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved
            nonPtlf
            categoryList={categories}
            description="SITE MOBILIZATION NOC NOTIFICATION"
          />
          {/* {renderNOC} */}
          {renderUploadFile}
          {/* {renderAcknowledgement} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        unitId={unitNo || ''}
        formNumber={17}
        data={currentForm09A}
      />
    </>
  );
}
