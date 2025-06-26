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
import { Alert, CardContent, Link } from '@mui/material';

// routes
import { paths } from 'src/routes/paths';
import { useRouter, usePathname } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm04, Form04Schema, type Form04SchemaType } from 'src/types/forms/form04';
import PDFViewer from 'src/components/error-card/error-card';
import FormInformation from '../shared/FormInformation';
import { getFiles } from 'src/utils/get-files';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { useAuthContext } from 'src/auth/hooks';
import { useCategoryStore } from 'src/store/useCategories';
import { editData, saveData, setBaseData } from 'src/lib/api';
import FileViwer from 'src/components/file-viewer/file-viewer';
import NoAccess from 'src/sections/error/no-access';
import { cu } from '@fullcalendar/core/internal-common';
import { ClipPath } from '@react-pdf/renderer';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import DisplayStatus from '../confirmation-modal/display-status';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';

type Props = {
  currentForm04?: IForm04;
  unitNo?: string;
};

export default function Form04NewEditForm({ currentForm04, unitNo }: Props) {
  const { categories } = useCategoryStore();

  const defaultValues = useMemo(() => (currentForm04 ? currentForm04 : undefined), [currentForm04]);

  // access control
  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const permissions = FORMFLOW['7'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isSubmitted = currentForm04?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm04?.statusId,
  });

  const [toRemove, setToRemove] = useState<string[]>([]);
  const isApproved = currentForm04?.statusId === 2;

  const methods = useForm<Form04SchemaType>({
    resolver: zodResolver(Form04Schema),
    defaultValues,
  });

  const [files, setFiles] = useState<File[]>([]);
  const [signatureModal, setSignatureModal] = useState(false);

  const router = useRouter();

  const pathName = usePathname();

  const {
    reset,
    handleSubmit,
    setValue,
    getValues,
    watch,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm04) {
          const data = await setBaseData(unitNo || '', 7);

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
      // const currentFiles = getValues('photoReference') || [];
      // setValue('photoReference', [...currentFiles, ...newFiles], { shouldValidate: true });
    },
    [getValues, setValue]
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

      if (!currentForm04) {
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

        response = serverResponse;
      }

      if (currentForm04) {
        const serverResponse = await editData(
          unitNo || '',
          7,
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
          toRemove
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        if (!currentForm04) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm04) {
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
        (!currentForm04 || (currentForm04?.uploads && currentForm04?.uploads.length === 0))
      ) {
        toast.error('Please upload at least one file');
        return;
      }

      try {
        let response = {
          success: false,
          message: '',
        };

        if (!currentForm04) {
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
                userId: user?.PK || '',
                name: `${user?.firstName} ${user?.lastName}`,
                field: `Submitter (${user?.role})`,
                dateSigned: new Date().toISOString(),
              },
            ]
          );

          response = serverResponse;
        }

        if (currentForm04) {
          const serverResponse = await editData(
            unitNo || '',
            7,
            {
              ...data,
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            user?.PK || '',
            files.map((file) => ({
              field: 'conceptDesign',
              file,
            })),
            toRemove,
            [
              {
                id: uuidv4(),
                userId: user?.PK || '',
                name: `${user?.firstName} ${user?.lastName}`,
                field: `Submitter (${user?.role})`,
                dateSigned: new Date().toISOString(),
              },
            ]
          );

          response = serverResponse;
        }

        if (response.success) {
          toast.success('Form submitted successfully');

          setFiles([]);
          setToRemove([]);

          if (!currentForm04) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm04) {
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
      7,
      {
        ...currentForm04,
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
      <CardHeader title="UNIT DETAILS" subheader="Unit Information" sx={{ mb: 3 }} />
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
          <Field.DatePicker name="Date" label="Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderFileUpload = (
    <Card>
      <CardHeader title="CONCEPT DESIGN UPLOAD" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        {isEditable && (
          <Field.Upload
            name="photoReference"
            // @ts-ignore
            accept={['*']}
            value={files}
            multiple
            onDrop={handleDrop}
            onRemove={handleRemoveFile}
          />
        )}
        <FileViwer edit={isEditable} onChange={setToRemove} files={currentForm04?.uploads || []} />
      </Stack>
    </Card>
  );

  const renderSubmittalChecklist = (
    <Card>
      <CardHeader title="SUBMITTAL CHECKLIST" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          Conditions:
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          1. Minimum requirements as indicated by an asterisk (*) for a submission to be accepted as
          per Lease.
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          2. All changes on revised submission to be highlighted.
        </Typography>

        <Divider />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Standard Format Required
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist1"
          label="1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist2"
          label="All Drawings are fully dimensioned (metric)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist3"
          label="All Drawings are fully referenced in English"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist4"
          label="Line shops and restaurants use: 1/50 scale"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist5"
          label="Anchors and mini-majors : 1/100 scale"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist6"
          label="Materials are clearly referenced on drawings"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist7"
          label="Names of materials manufactures to be included"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist8"
          label="Photos of actual materials sample to be included"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist9"
          label="Others - please indicate here:"
        />

        <Field.Text
          name="formFields.others"
          disabled={!isEditable}
          label="Others"
          multiline
          rows={4}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Checklist of Required Submission
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          required
          name="formFields.checklist10"
          label="Furniture layout plan with merchandising & services"
        />

        <Field.Checkbox
          disabled={!isEditable}
          required
          name="formFields.checklist11"
          label="Flooring Plan"
        />

        <Field.Checkbox
          disabled={!isEditable}
          required
          name="formFields.checklist12"
          label="Reflected Ceiling Plan with lighting and AC Diffuser layout"
        />

        <Field.Checkbox
          disabled={!isEditable}
          required
          name="formFields.checklist13"
          label="Interior section elevation (at least 2)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          required
          name="formFields.checklist14"
          label="Shopfront elevation with SIGNAGE"
        />

        <Field.Checkbox
          disabled={!isEditable}
          required
          name="formFields.checklist15"
          label="Shopfront section (at least 1 through entrance and 1 through window display)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          required
          name="formFields.checklist16"
          label="Photos of previous shops or anything that helps explain the concept"
        />

        <Field.Checkbox
          disabled={!isEditable}
          required
          name="formFields.checklist17"
          label="3D rendered perspective of Shopfront with Signage minimum 3 views"
        />

        <Field.Checkbox
          disabled={!isEditable}
          required
          name="formFields.checklist18"
          label="3D Interior rendered perspectives with minimum 3 views"
        />
      </Stack>
    </Card>
  );

  const renderTARRequest = (
    <Card>
      <CardHeader title="SUBMITTED BY" sx={{ mb: 3 }} />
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
          <Field.Text
            name="TARName"
            label="Tenant Authorized Representative(TAR)"
            disabled
            value="Nashwa Hijazi"
          />
          <Field.Text name="TARDesignation" label="Designation" disabled />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled
            value={'Approved'}
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="formFields.tarApprovalDate" disabled label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderRDDComments = (
    <Card>
      <CardHeader title="RDD COMMENTS/ REVIEW STATUS" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          name="formFields.rddComments"
          label="Comments/Remarks"
          multiline
          rows={4}
          disabled
        />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" alignItems="flex-end" justifyContent="end" flexWrap="wrap">
        {isApprover && (currentForm04?.statusId === 1 || currentForm04?.statusId === 5) && (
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
              {!currentForm04 ? 'Submit' : 'Save changes'}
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

  if ((!currentForm04 || currentForm04?.statusId === 0) && isApprover) return <NoAccess />;

  return (
    <>
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            message={currentForm04?.reviewerComments || ''}
            statusId={currentForm04?.statusId || 0}
            upload={
              currentForm04?.reviewerUploads && currentForm04?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm04?.reviewerUploads[0].fileName,
                    downloadUrl: currentForm04?.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          {/* {errorCard(currentForm04?.formFields.rddComments || "", currentForm04?.version === 1 ? "/assets/GF09/drawings/TORYDESIGN.pdf":"")} */}
          <FormInformation
            isApproved
            description="CONCEPT DESIGN SUBMISSION LIST"
            nonPtlf
            categoryList={categories}
          />
          {renderFileUpload}
          {/* TODO - THIS IS STATIC */}
          {/* <PDFViewer fileUrl='/assets/GF09/drawings/TORYDESIGN.pdf' /> */}
          {renderSubmittalChecklist}
          {/* {renderTARRequest} */}
          {/* {renderRDDComments} */}
          <SignatureCard signatures={currentForm04?.signatures || []} />
          <Signature
            noChild
            isOpen={signatureModal}
            formMode
            onOpenChange={setSignatureModal}
            submitAction={() => {
              onSubmit();
            }}
          />
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        unitId={unitNo || ''}
        formNumber={7}
        data={currentForm04}
      />
    </>
  );
}
