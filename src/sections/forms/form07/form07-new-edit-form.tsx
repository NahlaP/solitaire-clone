import { useMemo } from 'react';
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
import { useRouter } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm07, Form07Schema, type Form07SchemaType } from 'src/types/forms/form07';
import { RDD_VALUE, TAR_DESIGNATION, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm07?: IForm07;
  unitNo?: string;
};

export default function Form07NewEditForm({ currentForm07, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm07),
      ...{
        fields: currentForm07?.fields || {
          feasibilityYes: false,
          feasibilityNo: false,
          costVariation: 0,
          vat: 0,
          totalCost: 0,
          tarProposalApprovalDate: '',
          landlordApprovalDate: '',
          tarConfirmationDate: '',
          tvrCompletionDate: '',
          tvrWorkClosureDate: '',
          floorManagerConfirmationDate: '',
          rddConfirmationDate: '',
          tarApprovalDate: '',
        },
      },
    }),
    [currentForm07]
  );

  const isApproved = currentForm07?.recordStatus === "APPROVED";

  const methods = useForm<Form07SchemaType>({
    resolver: zodResolver(Form07Schema),
    defaultValues,
  });

  const router = useRouter();

  const {
    reset,
    watch,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm07 ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.product.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const renderLease = (
    <Card>
      <CardHeader title="Unit Details" subheader="Unit Information" sx={{ mb: 3 }} />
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
          <Field.Text disabled={isApproved} name="tenantDetails.shop" label="Shop Name" />
          <Field.Text disabled={isApproved} name="unitDetails.unitNumber" label="Unit Number" />

          <Field.Text disabled={isApproved} name="unitDetails.floor" label="Location" />
          <Field.DatePicker disabled name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const TVRProposal = (
    <Card>
      <CardHeader title="TVR Proposal" sx={{ mb: 3 }} />
      <Divider />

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
          <Field.Text disabled={isApproved} name="TARName" value={TAR_VALUE} label="Tenant Authorized Representative(TAR)" />

          <Field.Autocomplete
            disabled
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled name="fields.tarProposalApprovalDate" label="Approval Date" />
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
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Feasibility of TVR:
        </Typography>
        <Field.Checkbox disabled name="feasibiltyYes" label="Yes" />
        <Field.Checkbox disabled name="feasibiltyYesNo" label="No" />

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
          <Field.Text disabled={isApproved} name="fields.costVariation" label="Cost of Variation" />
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
          <Field.Text disabled={isApproved} name="fields.vat" label="VAT" />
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
          <Field.Text disabled={isApproved} name="fields.totalCost" label="Total Cost" />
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
          <Field.Text disabled={isApproved} name="LandlordName" label="Landlord" />

          <Field.Autocomplete
            disabled
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled name="fields.landlordApprovalDate" label="Approval Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderTARApproval = (
    <Card>
      <CardHeader title="Tenant/TAR Approval and Confirmation of TVR Cost" sx={{ mb: 3 }} />

      <Divider />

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
          <Field.Text disabled={isApproved} name="TARName" value={TAR_VALUE} label="Tenant Authorized Representative(TAR)" />
          <Field.Text disabled={isApproved} name="TARDesignation" value={TAR_DESIGNATION} label="Designation" />

          <Field.Autocomplete
            disabled
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled name="fields.tarConfirmationDate" label="Confirmation Date" />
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
      <Divider />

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
          <Field.DatePicker disabled name="fields.tvrCompletionDate" label="TVR Completion Date" />

          <Field.DatePicker disabled name="fields.tvrWorkClosureDate" label="TVR Work Closure Date" />

          <Field.Text disabled={isApproved} name="LandlordName" label="LL PM/FM Representative Name" />
          <Field.Text disabled={isApproved} name="RDDName" value={RDD_VALUE} label="RDD Representative Name" />

          <Field.Autocomplete
            disabled
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.Autocomplete
            disabled
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled name="fields.floorManagerConfirmationDate" label="Confirmation Date" />

          <Field.DatePicker disabled name="fields.rddConfirmationDate" label="Confirmation Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm07 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved={isApproved} description="TVR" />
        {TVRProposal}
        {TVRFeasibilityCost}
        {renderTARApproval}
        {renderTVRCondition}
        {renderTVRCompletionRecord}
        {renderActions}
      </Stack>
    </Form>
  );
}
