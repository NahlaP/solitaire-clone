import { toast } from 'sonner';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';

import { Form, Field } from 'src/components/hook-form';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm01, Form01Schema, type Form01SchemaType } from 'src/types/forms/form01';

type Props = {
  currentForm01?: IForm01;
  unitId: string;
};

export default function Form01NewEditForm({ unitId, currentForm01 }: Props) {
  const router = useRouter();

  const loadingSave = useBoolean();

  const loadingSend = useBoolean();

  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm01),
      ...{
        fields: currentForm01?.fields || {
          permittedUse: '',
          areaComment: '',
          commencementDate: '',
          commencementComment: '',
          estimatedOpeningDate: '',
          estimatedOpeningComment: '',
          leaseExpiryDate: '',
          leaseExpiryComment: '',
          buildingOpeningDate: '',
          buildingOpeningComment: '',
          handOverDate: '',
          handoverComment: '',
          conceptDesignDate: '',
          conceptDesignComment: '',
          detailedDesignDate: '',
          detailedDesignComment: '',
          dateIssued: '',
          notifiedBy: '',
          dateContacted: '',
        },
      },
    }),
    [currentForm01]
  );

  const methods = useForm<Form01SchemaType>({
    resolver: zodResolver(Form01Schema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const handleSaveAsDraft = handleSubmit(async (data) => {
    loadingSave.onTrue();

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      loadingSave.onFalse();
      router.push(paths.dashboard.invoice.root);
      console.info('DATA', JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
      loadingSave.onFalse();
    }
  });

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      toast.success(currentForm01 ? 'Edit Success!' : 'Create Success!');
    } catch (error) {
      console.log(error);
    }
  });

  const renderTenancy = (
    <Card>
      <CardHeader
        title="TENANCY LOCATION"
        subheader="Development and Unit Information"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="development" label="Development" disabled />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="unitDetails.unitNumber" label="Unit Number" />
          <Field.Text name="unitDetails.area" label="Unit Area(sqm)" />
          <Field.Text name="unitDetails.floor" label="Unit Floor" />
          <Field.Text name="unitDetails.zone" label="Unit Zone" />
          <Field.Autocomplete
            name="UnitCategory"
            label="Unit Category"
            autoHighlight
            options={['Line', 'F&B', 'Anchor']}
          />
          <Field.Text name="subCategory" label="Sub-Category" />
        </Box>

        <Field.Text name="fields.areaComment" label="Area / Comment" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderContactDetails = (
    <Card>
      <CardHeader
        title="TENANT CONTACT DETAILS"
        subheader="Leasing and Tenant Contact Details"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="ParentCompany" label="Parent Company/ Group" disabled />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="CompanyName" label="Proposed Tenant's Company Name" />
          <Field.Text name="CompanyCode" label="Company Code" />
        </Box>

        <Field.Text name="ShopName" label="Proposed Shop / Trade Name" />
        <Field.Text name="fields.PermittedUse" label="Permitted Use" multiline rows={4} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="leasingContact1" label="Leasing Contact Person" />
          <Field.Text name="leasing1Designation" label="Designation" />
          <Field.Text name="leasing1Phone" label="Telephone / Mobile Number" />
          <Field.Text name="leasing1Email" label="Email" />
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
          <Field.Text name="leasingContact2" label="Leasing Contact Person" />
          <Field.Text name="leasing2Designation" label="Designation" />
          <Field.Text name="leasing2Phone" label="Telephone / Mobile Number" />
          <Field.Text name="leasing2Email" label="Email" />
        </Box>

        <Field.Text name="officeAddress" label="Office Address" multiline rows={4} />
        <Field.Text name="contactComments" label="Comments" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderKeyDates = (
    <Card>
      <CardHeader
        title="KEY DATES AS PER OFFER LETTER"
        subheader="Design, Handover and Fit Out Dates"
        sx={{ mb: 3 }}
      />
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
          <Field.Text name="term" label="Term" />
          <Field.Text
            name="fitOutPeriodDays"
            label="Fit Out Period (Days)"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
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
          <Field.DatePicker
            name="fields.commencementDate"
            label="Estimated Fit Out Commencement Date"
          />
          <Field.Text name="CommencementComment" label="Comment" />

          <Field.DatePicker name="fields.estimatedOpeningDate" label="Estimated Opening Date" />
          <Field.Text name="EstimatedOpeningComment" label="Comment" />

          <Field.DatePicker name="fields.leaseExpiryDate" label="Lease Expiry Date" />
          <Field.Text name="LeaseExpiryComment" label="Comment" />

          <Field.DatePicker name="fields.buildingOpeningDate" label="Building Opening Date" />
          <Field.Text name="BuildingOpeningComment" label="Comment" />

          <Field.DatePicker name="fields.handOverDate" label="Date of Handover" />
          <Field.Text name="HandoverComment" label="Comment" />

          <Field.DatePicker name="fields.conceptDesignDate" label="Concept Design Submission" />
          <Field.Text name="ConceptDesignComment" label="Comment" />

          <Field.DatePicker name="fields.detailedDesignDate" label="Detailed Design Submission" />
          <Field.Text name="DetailedDesignComment" label="Comment" />
        </Box>
      </Stack>
    </Card>
  );

  const renderNotes = (
    <Card>
      <CardHeader title="NOTES" subheader="Lessee Terms and Conditions" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Editor name="Notes" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
      </Stack>
    </Card>
  );

  const renderNotificationToReleaseUnitDrawings = (
    <Card>
      <CardHeader
        title="NOTIFICATION TO RELEASE UNIT DRAWINGS"
        subheader="Leasing Admin, Approved Leasing"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="LeasingAdminDetails.Name" label="Leasing Admin" />
        <Field.DatePicker name="fields.dateIssued" label="Date Issued" />
        <Field.Text name="LeasingDetails.Name" label="Approved - Leasing" />
      </Stack>
    </Card>
  );

  const renderNotifyKickOff = (
    <Card>
      <CardHeader
        title="NOTIFICATION TO PROCEED WITH KICK OFF"
        subheader="Tenant Coordination Team"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="Fields.NotifiedBy" label="Notified By" />
        <Field.DatePicker name="fields.dateContacted" label="Date Contacted" />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        <LoadingButton
          color="inherit"
          size="large"
          variant="outlined"
          loading={loadingSave.value && isSubmitting}
          onClick={handleSaveAsDraft}
        >
          Save as draft
        </LoadingButton>
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          {!currentForm01 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderTenancy}
        {renderContactDetails}
        {renderKeyDates}
        {renderNotes}
        {renderNotificationToReleaseUnitDrawings}
        {renderNotifyKickOff}
        {renderActions}
      </Stack>
    </Form>
  );
}
