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
import InputAdornment from '@mui/material/InputAdornment';

// routes
import { paths } from 'src/routes/paths';
import { useRouter, usePathname, useSearchParams } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm19, Form19Schema, type Form19SchemaType } from 'src/types/forms/form19';
import { TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';
import { FORMFLOW } from 'src/types/forms/form-names';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import StatusField from '../fields/status-field';
import DisplayStatus from '../confirmation-modal/display-status';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm19?: Form19SchemaType;
  unitNo?: string;
};

export default function Form19NewEditForm({ currentForm19, unitNo }: Props) {
  const defaultValues = useMemo(() => currentForm19, [currentForm19]);
  const params = useSearchParams();
  const permissions = FORMFLOW['30'];
  const { categories } = useCategoryStore();
  const { user } = useAuthContext();
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isApproved = typeof currentForm19?.statusId === 'number' && currentForm19.statusId === 2;
  const isSubmitted = currentForm19?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm19?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });
  const [signatureModal, setSignatureModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const methods = useForm<Form19SchemaType>({
    resolver: zodResolver(Form19Schema),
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

  const values = watch();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm19) {
          const data = await setBaseData(unitNo || '', 30);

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

    setLoading(true);

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm19) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
        });

        response = serverResponse;
      }

      if (currentForm19) {
        const serverResponse = await editData(
          unitNo || '',
          30,
          {
            ...data,
            statusId: 0,
          },
          user?.PK || ''
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        if (!currentForm19) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm19) {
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

        if (!currentForm19) {
          const serverResponse = await saveData(
            {
              ...data,
              createdBy: user?.PK || '',
              createdByName: `${user?.firstName} ${user?.lastName}`,
              statusId: 1,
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
        if (currentForm19) {
          const serverResponse = await editData(
            unitNo || '',
            30,
            {
              ...data,
              statusId: 1,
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

          if (!currentForm19) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm19) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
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
      30,
      {
        ...currentForm19,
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
          <Field.Text disabled={!isEditable} name="tenantDetails.shop" label="Shop Name" />
          <Field.Text disabled={!isEditable} name="unitDetails.unitNumber" label="Unit Number" />

          <Field.Text disabled={!isEditable} name="unitDetails.floor" label="Location" />
          <Field.DatePicker disabled={!isEditable} name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderpenaltyStatement = (
    <Card>
      <CardHeader
        title="Penalty Statement"
        subheader="Cost is computed based on government standards"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Penalties Due
        </Typography>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Late Opening Penalty
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            disabled={!isEditable}
            name="formFields.lateOpeningPenalty"
            label="Late Opening Penalty"
            placeholder="0.00"
            type="number"
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Box component="span" sx={{ color: 'text.disabled' }}>
                    AED
                  </Box>
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Other Amount
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            disabled={!isEditable}
            name="formFields.otherAmount"
            label="Other Amount"
            placeholder="0.00"
            type="number"
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Box component="span" sx={{ color: 'text.disabled' }}>
                    AED
                  </Box>
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Total
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            disabled={!isEditable}
            name="formFields.total"
            label="Total"
            placeholder="0.00"
            type="number"
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Box component="span" sx={{ color: 'text.disabled' }}>
                    AED
                  </Box>
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          *If applicable, please refer to attached fit-out summary and calculation
        </Typography>
      </Stack>
    </Card>
  );

  const renderPermissionToTradeRequest = (
    <Card>
      <CardHeader title="Permission to Trade Request (Tenant)" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          We, the tenant confirm to have completed all works including pre-opening requirements.
          Requesting for permission to allow us to open our unit for operation to trade on date:
          ______.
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
          <Field.Text disabled={!isEditable} name="formFields.tarName" label="Tenant/ TAR" />
          <StatusField
            name="formFields.tarStatus"
            label="Confirmation Status"
            disabled={!isEditable}
          />
          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.tarApprovalDate"
            label="Approval Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderPermissionToTradeLandlordNOC = (
    <Card>
      <CardHeader title="Permission to Trade-Landlord NOC" sx={{ mb: 3 }} />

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
            name="formFields.rddName"
            label="Retail Design & Delivery Department"
          />
          <StatusField
            name="formFields.rddStatus"
            label="Confirmation Status"
            disabled={!isEditable}
          />
          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.rddApprovalDate"
            label="Approval Date"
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
            name="formFields.facilitiesManagementName"
            label="Facilities Management"
          />
          <StatusField
            name="formFields.facilitiesManagementStatus"
            label="Confirmation Status"
            disabled={!isEditable}
          />
          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.facilitiesManagementApprovalDate"
            label="Approval Date"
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
            name="formFields.financeDepartmentName"
            label="Finance Department"
          />
          <StatusField
            name="formFields.financeDepartmentStatus"
            label="Confirmation Status"
            disabled={!isEditable}
          />
          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.financeDepartmentApprovalDate"
            label="Approval Date"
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
            name="formFields.leasingDepartmentName"
            label="Leasing Department"
          />
          <StatusField
            name="formFields.leasingDepartmentStatus"
            label="Confirmation Status"
            disabled={!isEditable}
          />
          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.leasingDepartmentApprovalDate"
            label="Approval Date"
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
            name="formFields.retailRelationshipName"
            label="Retail Relationship"
          />
          {/* <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={!isEditable}
            value="Approved"
            options={['Approved', 'Not Approved']}
          /> */}
          <StatusField
            name="formFields.retailStatus"
            label="Confirmation Status"
            disabled={!isEditable}
          />
          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.retailRelationshipApprovalDate"
            label="Approval Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderAssetManagementApproval = (
    <Card>
      <CardHeader
        title="Landlord/PM-FM Inspection Witnessing Approval Status/Comments"
        sx={{ mb: 3 }}
      />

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
            name="formFields.generalManagerName"
            label="General Manager"
          />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={!isEditable}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.generalManagerApprovalDate"
            label="Approval Date"
          />
        </Box>

        <Field.Text
          disabled={!isEditable}
          name="formFields.remarks"
          label="Comments/Remarks"
          multiline
          rows={4}
        />
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm19?.signatures || []} />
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
        {isApprover && (currentForm19?.statusId === 1 || currentForm19?.statusId === 5) && (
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
              disabled={!isEditable}
              onClick={saveAsDraft}
            >
              Save as draft
            </LoadingButton>
            <LoadingButton
              type="button"
              variant="contained"
              size="large"
              loading={isSubmitting || loading}
              disabled={!isEditable || isSubmitting || loading}
              onClick={() => {
                setSignatureModal(true);
              }}
            >
              {!currentForm19 ? 'Submit' : 'Save changes'}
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
      {currentForm19 && <VersionList unitId={unitNo || ''} formNumber={30} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            statusId={currentForm19?.statusId || 0}
            message={currentForm19?.reviewerComments || ''}
          />
          <FormInformation
            isApproved={isApproved}
            description="PERMISSION TO TRADE"
            nonPtlf
            categoryList={categories}
          />
          {renderpenaltyStatement}
          {renderPermissionToTradeRequest}
          {renderPermissionToTradeLandlordNOC}
          {/* {renderAssetManagementApproval} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
    </>
  );
}
