// import {useGetForms} from "../../api/form";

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

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm06, Form06Schema, type Form06SchemaType } from 'src/types/forms/form06';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { TAR_DESIGNATION, TAR_VALUE } from '@units/GF-09/default';
import { Alert } from '@mui/material';
import FormInformation from '../shared/FormInformation';
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { useCategoryStore } from 'src/store/useCategories';
import { editData, saveData, setBaseData } from 'src/lib/api';
import FileViwer from 'src/components/file-viewer/file-viewer';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import ShowComment from '../confirmation-modal/show-comment';
import DisplayStatus from '../confirmation-modal/display-status';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import { s } from '@fullcalendar/core/internal-common';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm06?: IForm06;
  unitNo?: string;
};

export default function Form06NewEditForm({ currentForm06, unitNo }: Props) {
  const { categories } = useCategoryStore();

  const defaultValues = useMemo(() => currentForm06, [currentForm06]);

  // FORM CONTROL
  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const permissions = FORMFLOW['10'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isSubmitted = currentForm06?.statusId === 1;
  const isApproved = currentForm06?.statusId === 2;
  const isUnderReview = currentForm06?.statusId === 5;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm06?.statusId,
  });
  const [files, setFiles] = useState<File[]>([]);
  const [toDelete, setToDelete] = useState<string[]>([]);
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm<Form06SchemaType>({
    resolver: zodResolver(Form06Schema),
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
        if (!currentForm06) {
          const data = await setBaseData(unitNo || '', 10);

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

      if (!currentForm06) {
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

      if (currentForm06) {
        console.log('toDelete', toDelete);

        const serverResponse = await editData(
          unitNo || '',
          10,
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

        if (!currentForm06) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm06) {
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
        (!currentForm06 || (currentForm06?.uploads && currentForm06?.uploads.length === 0))
      ) {
        toast.error('Please upload at least one file');
        return;
      }

      try {
        let response = {
          success: false,
          message: '',
        };

        if (!currentForm06) {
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

        if (currentForm06) {
          console.log('toDelete', toDelete);

          const serverResponse = await editData(
            unitNo || '',
            10,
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

          if (!currentForm06) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm06) {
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
      10,
      {
        ...currentForm06,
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

  const renderSubmittalChecklist = (
    <Card>
      <CardHeader title="Submittal Checklist" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Conditions:
        </Typography>
        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          <ul>
            <li>
              1. Minimum requirements as indicated by an asterisk (*) for a submission to be
              accepted as per Lease.
            </li>
            <li>2. All changes on revised submission to be highlighted.</li>
            <li>3. Please see attached addendum to consider in submitting the design</li>
          </ul>
        </Typography>

        <Divider />

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Note: Following are mandatory DESIGN CHECKLIST to be ticked with ALL applicable drawings
          submitted in the package. Only COMPLETE submission will be accepted for review. Please
          ensure to re-check for any missing details before sending the file/submission package to
          avoid rejection and delays due to non-compliance.
        </Typography>

        <Divider />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist1"
          label="1 Set of all drawings soft copy in PDF format"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist2"
          label="1 Set of Arch. Drawings"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist3"
          label="All Drawings are fully dimensioned (metric) with grid lines"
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
          label="Drawings are clearly referenced"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Common drawings required for all unit
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist7"
          label="Coordinated Reflected Ceiling Layout (incl. all above ceiling layout)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist8"
          label="Small Power Layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist9"
          label="Lighting layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist10"
          label="Power Load Distribution Schedule*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist11"
          label="Power Single Line diagram*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist12"
          label="Emergency Lighting Layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist13"
          label="Telephone and Data layout *"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist14"
          label="Fire Alarm Layout - below & above ceiling*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist15"
          label="Fire alarm schematic"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist16"
          label="Firefighting Layout - below & above ceiling *"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist17"
          label="HVAC Layout* including FCU/AHU chilled water ducting"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist18"
          label="Heat Load Calculation*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist19"
          label="Water Piping layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist20"
          label="Drainage Piping layout*"
        />

        <Field.Checkbox disabled={!isEditable} name="formFields.checklist21" label="Others" />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist22"
          label="TVR (Form 07)* (if any)"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          For F&B/Café Units (in addition to above)
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist23"
          label="Heat Load for kitchen*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist24"
          label="Kitchen hood drawing and calculations*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist25"
          label="Ventilation layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist26"
          label="Ventilation Schematic Diagram*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist27"
          label="Kitchen hood fire suppression system layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist28"
          label="LPG Piping distribution layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist29"
          label="Kitchen equipment layout*"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Roof Access units and Anchors units only (in addition to above)
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist30"
          label="Chilled water piping layout inside unit *"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist31"
          label="Essential Power/ Central Battery system Layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist32"
          label="Roof small power layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist33"
          label="Roof HVAC Layout* (ducting and chilled water)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist34"
          label="Smoke extract distribution layout*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist35"
          label="Security/CCTV/PAVA System Layout"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist36"
          label="HVAC Equipment selections*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist37"
          label="Electrical Equipment technical details"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist38"
          label="Firefighting Equipment technical specs submissions"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist39"
          label="Fire Alarm Equipment technical specs submissions*"
        />

        <Field.Checkbox disabled={!isEditable} name="formFields.checklist40" label="Others" />
      </Stack>
    </Card>
  );

  const renderFileUpload = (
    <Card>
      <CardHeader title="MEP Detail Design Upload" sx={{ mb: 3 }} />

      <Stack sx={{ p: 3 }}>
        {isEditable && (
          <Field.Upload
            name="photoReference"
            multiple
            // @ts-ignore
            accept={['*']}
            disabled={!isEditable}
            value={files}
            onDrop={handleDrop}
            onRemove={handleRemoveFile}
          />
        )}
        {currentForm06?.uploads && currentForm06.uploads.length > 0 && (
          <Typography sx={{ mb: 2, mt: isEditable ? 2 : 0 }}>Existing Files</Typography>
        )}
        <FileViwer edit={isEditable} files={currentForm06?.uploads || []} onChange={setToDelete} />
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm06?.signatures || []} />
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
        {isApprover && (currentForm06?.statusId === 1 || currentForm06?.statusId === 5) && (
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
              {!currentForm06 ? 'Submit' : 'Save changes'}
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
      {currentForm06 && <VersionList unitId={unitNo ?? ''} formNumber={10} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          {/* {errorCard(currentForm06?.formFields.rddComments || "")} */}
          <DisplayStatus
            statusId={currentForm06?.statusId || 0}
            message={currentForm06?.reviewerComments || ''}
            upload={
              currentForm06?.reviewerUploads && currentForm06?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm06?.reviewerUploads[0].fileName,
                    downloadUrl: currentForm06?.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm06?.statusId || 0}
            formNumber={10}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved
            nonPtlf
            description="MEP DETAIL DESIGN SUBMISSION LIST"
            categoryList={categories}
          />
          {renderSubmittalChecklist}
          {renderFileUpload}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        unitId={unitNo || ''}
        formNumber={10}
        data={currentForm06}
      />
    </>
  );
}
