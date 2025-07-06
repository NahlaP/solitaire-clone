import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm13, Form13Schema, type Form13SchemaType } from 'src/types/forms/form13';
// import {useGetForms} from "../../api/form";

import { useEffect, useMemo, useState } from 'react';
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
import { useRouter, useSearchParams } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import Form13AMergeEditForm from './form13a-merge-view';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import FormInformation from '../shared/FormInformation';
import { useAuthContext } from 'src/auth/hooks';
import { useCategoryStore } from 'src/store/useCategories';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import { uuidv4 } from 'src/utils/uuidv4';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import DisplayStatus from '../confirmation-modal/display-status';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm13?: IForm13;
  unitNo?: string;
};

export default function Form13NewEditForm({ currentForm13, unitNo }: Props) {
  const defaultValues = useMemo(() => (currentForm13 ? currentForm13 : undefined), [currentForm13]);
  const params = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const { categories } = useCategoryStore();
  const isSubmitted = currentForm13?.statusId === 1;
  const isApproved = currentForm13?.statusId === 2;
  const permissions = FORMFLOW['32'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm13?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm<Form13SchemaType>({
    resolver: zodResolver(Form13Schema),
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

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm13) {
          const data = await setBaseData(unitNo || '', 32);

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

  const saveAsDraft = async () => {
    const data = values;

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm13) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
          createdByName: `${user?.firstName} ${user?.lastName}`,
        });

        response = serverResponse;
      }

      if (currentForm13) {
        const serverResponse = await editData(
          unitNo || '',
          32,
          {
            ...data,
            statusId: 0,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          },
          user?.PK || ''
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        if (!currentForm13) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm13) {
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

        if (!currentForm13) {
          const serverResponse = await saveData(
            {
              ...data,
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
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

        if (currentForm13) {
          const serverResponse = await editData(
            unitNo || '',
            32,
            {
              ...data,
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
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

          if (!currentForm13) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm13) {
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
      32,
      {
        ...currentForm13,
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

  const renderDefaultChecklist = (
    <Card>
      <CardHeader
        title="Details of Default"
        subheader="As per the terms of your lease, you must take immediate action to correct the default described below. Failure to do so within the time period indicated herein, corrective action on behalf of the Landlord will be taken and all costs associated will be payable by the tenant."
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Safety Equipment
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
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.safetyEquimpentChecklist1"
            label="Helmet"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.safetyEquimpentChecklist2"
            label="Safety Shoes"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.safetyEquimpentChecklist3"
            label="Eye Protection"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.safetyEquimpentChecklist4"
            label="Safety Harness"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Hoarding Condition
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
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.hoardingConditionChecklist1"
            label="Damaged"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.hoardingConditionChecklist2"
            label="Not Secured"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.hoardingConditionChecklist3"
            label="No signage"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.hoardingConditionChecklist4"
            label="Relevant Notices posted"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          housekeeping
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
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.housekeepingChecklist1"
            label="Untidy"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.housekeepingChecklist2"
            label="Unsafe"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.housekeepingChecklist3"
            label="Debris or Rubbish Removal"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Damages to Property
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
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.damageToPropertyChecklist1"
            label="Property of Landlord"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.damageToPropertyChecklist2"
            label="Property of other tenant"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.damageToPropertyChecklist3"
            label="Property of Statury Authority"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Construction Defects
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
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.constructionDefectsChecklist1"
            label="Not as Landlord approved drawings"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.constructionDefectsChecklist2"
            label="Not as Landlord approved materials"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.constructionDefectsChecklist3"
            label="Others"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Unsafe Equipments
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
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.unsafeEquipmentChecklist1"
            label="Scaffolding"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.unsafeEquipmentChecklist2"
            label="Electrical Tools"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.unsafeEquipmentChecklist3"
            label="Power Leads"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Text
          disabled={!isEditable}
          name="dangerousPractices"
          label="Dangerous Practices"
          multiline
          rows={4}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Text
          disabled={!isEditable}
          name="Rectification"
          label="Description of Damage and Required Rectification"
          multiline
          rows={4}
        />
      </Stack>
    </Card>
  );

  const renderReInspection = (
    <Card>
      <CardHeader title="Re-Inspection" sx={{ mb: 3 }} />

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
            name="formFields.inspectionByName"
            label="Inspected by"
          />

          <Field.Autocomplete
            disabled={!isEditable}
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={['Approved', 'Not Approved']}
          />

          <Field.Text disabled={!isEditable} name="Status" label="Status as Default" />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.inspectionDate"
            label="Inspection Date"
          />
        </Box>

        <Field.Text
          disabled={!isEditable}
          name="formFields.remainingCorrectiveAction"
          label="Remaining Corrective Action(if required)"
          multiline
          rows={4}
        />
      </Stack>
    </Card>
  );

  const renderDefaultNoticeStatus = (
    <Card>
      <CardHeader title="Default Notice Status" sx={{ mb: 3 }} />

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
            name="formFields.noticeIssuedByName"
            label="Notice Issued by"
          />
          <Field.Autocomplete
            disabled={!isEditable}
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.noticeDate"
            label="Notice Date"
          />
        </Box>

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
            name="TARName"
            label="Notice Received By(TENANT/TAR)"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" alignItems="flex-end" justifyContent="end" flexWrap="wrap">
        {isApprover && (currentForm13?.statusId === 1 || currentForm13?.statusId === 5) && (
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
              {!currentForm13 ? 'Submit' : 'Save changes'}
            </LoadingButton>
          </>
        )}
      </Stack>
    </Box>
  );

  return (
    <>
      {currentForm13 && <VersionList unitId={unitNo ?? ''} formNumber={32} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            statusId={currentForm13?.statusId || 0}
            message={currentForm13?.reviewerComments || ''}
            upload={
              currentForm13?.reviewerUploads && currentForm13?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm13.reviewerUploads[0].fileName,
                    downloadUrl: currentForm13.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm13?.statusId || 0}
            formNumber={32}
            isEditor={isEditor}
          />
          <FormInformation
            nonPtlf
            isApproved={isApproved}
            description="TVR"
            categoryList={categories}
          />
          {renderDefaultChecklist}
          {renderReInspection}
          {renderDefaultNoticeStatus}
          <Form13AMergeEditForm isEditable={isEditable} />
          <SignatureCard signatures={currentForm13?.signatures || []} />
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
        formNumber={32}
        unitId={unitNo || ''}
        data={currentForm13}
      />
    </>
  );
}
