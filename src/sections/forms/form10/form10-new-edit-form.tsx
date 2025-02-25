// types
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
// mui
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
// routes
import { useRouter } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm10, Form10Schema, type Form10SchemaType } from 'src/types/forms/form10';
import { Grid } from '@mui/material';
import Form10Status from './component/form10-status';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm10?: IForm10;
  unitNo?: string;
};

export default function Form10NewEditForm({ currentForm10, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm10),
      ...{
        fields: currentForm10?.fields || {
          checklist1: false,
          checklist2: false,
          checklist3: false,
          checklist4: false,
          checklist5: false,
          checklist6: false,
          checklist7: false,
          checklist8: false,
          checklist9: false,
          checklist10: false,
          checklist11: false,
          checklist12: false,
          checklist13: false,
          checklist14: false,
          checklist15: false,
          checklist16: false,
          others: '',
          tarApprovalDate: '',
          rddApprovalDate: '',
          landlordComments: '',
          landlordName: '',
          landlordApprovalDate: '',
        },
      },
    }),
    [currentForm10]
  );

  const isApproved = currentForm10?.recordStatus === 'APPROVED';

  const methods = useForm<Form10SchemaType>({
    resolver: zodResolver(Form10Schema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const router = useRouter();

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm10 ? 'Update success!' : 'Create success!');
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
          <Field.Text name="tenantDetails.shop" label="Shop Name" disabled />
          <Field.Text name="unitDetails.unitNumber" label="Unit Number" disabled />

          <Field.Text name="unitDetails.floor" label="Location" disabled />
          <Field.Autocomplete
            name="TenancyType"
            label="Tenancy Type"
            autoHighlight
            value="Line"
            disabled={isApproved}
            options={['Line', 'F&B', 'Anchor']}
          />

          <Field.DatePicker disabled={isApproved} name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderInspectionChecklist = (
    <Card>
      <CardHeader
        title="Inspection Checklist"
        subheader="We give 48 hours notice that the following will be available for inspection"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Please note: Two(2) working days notice must be advised for any inspection request. A full
          set of CLEAN AND STAMPED APPROVED DRAWING must be available on site at all times
        </Typography>

        <Divider />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist1"
          label="Base floor waterproofing Dry areas with 2 coats bitumen paint application inspection"
        />
        <Form10Status name="" />    

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist2"
          label="Base floor waterproofing Wet areas with 2 coats 4mm membrane application inspection
                for pond test"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist3"
          label="Drainage pipe inspection for gravity and flow test"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist4" label="Ceiling closure / MEP 1st Fix inspection" />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist5"
          label="Sprinkler pipe pressure test inspection @ 12 bar"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist6"
          label="Chilled water pipe pressure test inspection @ 14 bar"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist7"
          label="Chemical flushing inspection with service provider"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist8"
          label="Water pipe pressure test inspection @ 10 bar"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist9"
          label="Chlorination treatment inspection with service provider"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist10"
          label="Fire alarm test inspection with CD consultant/agency"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist11" label="DB- Cold/Megger test inspection" />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist12"
          label="DB- live test inspection with 3rd Party agency"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist13"
          label="LPG Pressure Test inspection with CD consultant/agency"
        />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist14" label="Roof Inspection" />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist15" label="Grease Trap installation" />
        <Form10Status name="" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist16" label="Others" />
        <Form10Status name="" />

        <Field.Text name="fields.others" label="Others" multiline rows={2} />
      </Stack>
    </Card>
  );

  const renderTARRequest = (
    <Card>
      <CardHeader title="Requested by Contractor`'`s Representative" sx={{ mb: 3 }} />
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
          <Field.Text name="TARName" value={TAR_VALUE} label="Tenant Authorized Representative(TAR)" disabled />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled={isApproved} name="fields.tarApprovalDate" label="Approval Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderRDDEndorsement = (
    <Card>
      <CardHeader title="Endorsed by RDD Representative" sx={{ mb: 3 }} />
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
          <Field.Text name="RDDName" value={RDD_VALUE} label="RDD Representative" disabled />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled={isApproved} name="fields.rddApprovalDate" label="Approval Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderLandlordComments = (
    <Card>
      <CardHeader
        title="Landlord/PM-FM Inspection Witnessing Approval Status/Comments"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text disabled={isApproved} name="fields.landlorComments" label="Comments/Remarks" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderLandlordWitnessing = (
    <Card>
      <CardHeader title="Landlord/PM-FM Representative" sx={{ mb: 3 }} />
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
          <Field.Text name="fields.landlordName" disabled label="Landlord/PM-FM Representative" />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            disabled={isApproved}
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled={isApproved} name="fields.landlordApprovalDate" label="Approval Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm10 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved={isApproved} description="WORK INSPECTION REQUEST" />
        {renderInspectionChecklist}
        {renderTARRequest}
        {renderRDDEndorsement}
        {renderLandlordComments}
        {renderLandlordWitnessing}
        {renderActions}
      </Stack>
    </Form>
  );
}
