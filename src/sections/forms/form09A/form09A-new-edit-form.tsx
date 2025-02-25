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
import { type IForm09A, Form09ASchema, type Form09ASchemaType } from 'src/types/forms/form09A';
import UploadFile from '../shared/UploadFile';
import { RDD_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm09A?: IForm09A;
  unitNo?: string;
};

export default function Form09ANewEditForm({ currentForm09A, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm09A),
      ...{
        fields: currentForm09A?.fields || {
          landlordName: '',
          landlordApprovalDate: '',
        },
      },
    }),
    [currentForm09A]
  );
  
  const isApproved = currentForm09A?.recordStatus === "APPROVED";

  const methods = useForm<Form09ASchemaType>({
    resolver: zodResolver(Form09ASchema),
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

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm09A ? 'Update success!' : 'Create success!');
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

  const renderNOC = (
    <Card>
      <CardHeader title="NOC to Proceed" sx={{ mb: 3 }} />
      <Divider />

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

        <Field.Text name="RDDName" value={RDD_VALUE} label="RDD-Tenancy Delivery Manager" disabled />
      </Stack>
    </Card>
  );

  const renderAcknowledgement = (
    <Card>
      <CardHeader title="Acknowledgement & NOC" sx={{ mb: 3 }} />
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
            disabled={isApproved}
            name="fields.landlordName"
            label="Landlord`s Representative-PM/FM/Mall Management"
          />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled={isApproved} name="fields.landlordApprovalDate" label="Approval Date" />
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

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm09A ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
      <FormInformation isApproved={isApproved} description="SITE MOBILIZATION NOC NOTIFICATION" />
        {renderNOC}
        <UploadFile
          name='fields.uploadFile'
          label='Email proof'
          setValue={setValue}
        />
        {renderAcknowledgement}
        {renderActions}
      </Stack>
    </Form>
  );
}
