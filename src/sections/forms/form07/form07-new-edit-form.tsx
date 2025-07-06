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
import { useRouter, usePathname } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm07, Form07Schema, type Form07SchemaType } from 'src/types/forms/form07';
import { RDD_VALUE, TAR_DESIGNATION, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { editData, saveData, setBaseData } from 'src/lib/api';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import StatusField from '../fields/status-field';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm07?: IForm07;
  unitNo?: string;
};

export default function Form07NewEditForm({ currentForm07, unitNo }: Props) {
  const defaultValues = useMemo(() => (currentForm07 ? currentForm07 : undefined), [currentForm07]);

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const { categories } = useCategoryStore();
  const isSubmitted = currentForm07?.statusId === 1;
  const isApproved = currentForm07?.statusId === 2;
  const permissions = FORMFLOW['8'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm07?.statusId,
  });
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm<Form07SchemaType>({
    resolver: zodResolver(Form07Schema),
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
        if (!currentForm07) {
          const data = await setBaseData(unitNo || '', 8);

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

  // Autofill TAR name if user is TAR and creating a new form
  useEffect(() => {
    if (!currentForm07 && user?.role === 'TAR' && !values.formFields?.tvrProposalTar) {
      setValue('formFields.tvrProposalTar', `${user.firstName} ${user.lastName}`.trim());
    }
  }, [user, currentForm07, setValue, values.formFields?.tvrProposalTar]);

  const saveAsDraft = async () => {
    const data = values;

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm07) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
          createdByName: `${user?.firstName} ${user?.lastName}`,
        });

        response = serverResponse;
      }

      if (currentForm07) {
        const serverResponse = await editData(
          unitNo || '',
          8,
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

        if (!currentForm07) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm07) {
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

        if (!currentForm07) {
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

        if (currentForm07) {
          const serverResponse = await editData(
            unitNo || '',
            8,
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

          if (!currentForm07) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm07) {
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
      8,
      {
        ...currentForm07,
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

  const TVRProposal = (
    <Card>
      <CardHeader title="TVR Proposal" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Note: Please describe scope of work supporting documents i.e layout plans, proposal,
          justification, site condition photo, reference and other relevant details for landlord`s
          review and assessment.Unit Information
        </Typography>

        <Divider />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Requested by:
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
          <Field.Text
            disabled={!isEditable}
            name="formFields.tvrProposalTar"
            label="Tenant Authorized Representative(TAR)"
          />

          <StatusField
            disabled={!isEditable}
            name="formFields.tvrProposalStatus"
            label="Confirmation Status"
          />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.tarProposalApprovalDate"
            label="Approval Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const TVRFeasibilityCost = (
    <Card>
      <CardHeader
        title="TVR Feasibility and Cost"
        subheader="Cost is computed based on government standards"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Feasibility of TVR:
        </Typography>
        <Field.Checkbox disabled={!isEditable} name="formFields.feasibiltyYes" label="Yes" />
        {/* <Field.Checkbox disabled={!isEditable} name="formFields.feasibiltyYesNo" label="No" /> */}

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.Text
            disabled={!isEditable}
            name="formFields.costVariation"
            label="Cost of Variation"
            type="number"
          />
        </Box>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.Text disabled={!isEditable} name="formFields.vat" label="VAT" type="number" />
        </Box>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.Text
            disabled={!isEditable}
            name="formFields.totalCost"
            label="Total Cost"
            type="number"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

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
            name="formFields.feasabilityLanlord"
            label="Landlord"
          />

          <StatusField
            disabled={!isEditable}
            name="formFields.feasibilityStatus"
            label="Confirmation Status"
          />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.landlordApprovalDate"
            label="Approval Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderTARApproval = (
    <Card>
      <CardHeader title="Tenant/TAR Approval and Confirmation of TVR Cost" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          By confirming, the Tenant/TAR agrees to pay 100% of the TVR cost.
        </Typography>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          To authorize and initiate TVR work, please submit this TVR form with approval/
          confirmation by Tenant/ TAR along with proof of TVR Payment.
        </Typography>

        <Divider />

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
            name="formFields.tarApprovalTar"
            label="Tenant Authorized Representative(TAR)"
          />
          <Field.Text
            disabled={!isEditable}
            name="formFields.tarApprovalDesignation"
            label="Designation"
          />

          <StatusField
            disabled={!isEditable}
            name="formFields.tarApprovalStatus"
            label="Confirmation Status"
          />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.tarConfirmationDate"
            label="Confirmation Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderTVRCondition = (
    <Card>
      <CardHeader
        title="Tenant/TAR Approval and Confirmation of TVR Cost"
        subheader="Please read the conditions"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          1. The tenant accepts responsibility on TVR works impacting the milestones, trade date and
          penalties including handover and rent start dates in the Lease Agreement.
        </Typography>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          2. Tenant to retain condition of the premises as per LOD.
        </Typography>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          3. `As-is` condition of the unit prior to vacating the premises is subject to Landlord`s
          approval.
        </Typography>
      </Stack>
    </Card>
  );

  const renderTVRCompletionRecord = (
    <Card>
      <CardHeader title="*TVR Completion Record (Internal Process)" sx={{ mb: 3 }} />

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
          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.tvrCompletionDate"
            label="TVR Completion Date"
          />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.tvrWorkClosureDate"
            label="TVR Work Closure Date"
          />

          <Field.Text
            disabled={!isEditable}
            name="formFields.llPMFMName"
            label="LL PM/FM Representative Name"
          />
          <Field.Text
            disabled={!isEditable}
            name="formFields.rddName"
            label="RDD Representative Name"
          />

          <StatusField
            disabled={!isEditable}
            name="formFields.FMStatus"
            label="Confirmation Status"
          />

          {/* <Field.Autocomplete
            disabled={!isEditable}
            name="formFields.RDDStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            options={['Approved', 'Not Approved']}
          /> */}
          <StatusField
            disabled={!isEditable}
            name="formFields.RDDStatus"
            label="Confirmation Status"
          />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.floorManagerConfirmationDate"
            label="Confirmation Date"
          />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.rddConfirmationDate"
            label="Confirmation Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" alignItems="flex-end" justifyContent="end" flexWrap="wrap">
        {isApprover && (currentForm07?.statusId === 1 || currentForm07?.statusId === 5) && (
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
              {!currentForm07 ? 'Submit' : 'Save changes'}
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
      {currentForm07 && <VersionList unitId={unitNo ?? ''} formNumber={8} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <SubmittedAlert
            statusId={currentForm07?.statusId || 0}
            formNumber={8}
            isEditor={isEditor}
          />
          <FormInformation
            nonPtlf
            isApproved={isApproved}
            description="TVR"
            categoryList={categories}
          />
          {TVRProposal}
          {TVRFeasibilityCost}
          {renderTARApproval}
          {renderTVRCondition}
          {renderTVRCompletionRecord}
          <SignatureCard signatures={currentForm07?.signatures || []} />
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
        formNumber={8}
        unitId={unitNo || ''}
        data={currentForm07}
      />
    </>
  );
}
