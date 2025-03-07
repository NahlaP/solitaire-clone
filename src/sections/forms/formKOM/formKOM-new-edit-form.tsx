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

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IFormKOM, FormKOMSchema, type FormKOMSchemaType } from 'src/types/forms/formKOM';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentFormKOM?: IFormKOM;
  unitNo?: string;
};

const KOMSelection = ['ARCH', 'MEP', 'ARCH & MEP'];

export default function FormKOMNewEditForm({ currentFormKOM, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentFormKOM),
      ...{
        fields: currentFormKOM?.fields || {
          archKOMNotes: '',
          mepKOMNotes: '',
          archKOMDate: '',
          mepKOMDate: '',
          rddCreationDate: '',
          tarAcknowledgementDate: '',
        },
      },
    }),
    [currentFormKOM]
  );

  const methods = useForm<FormKOMSchemaType>({
    resolver: zodResolver(FormKOMSchema),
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
      toast.success(currentFormKOM ? 'Update success!' : 'Create success!');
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
          <Field.DatePicker name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderArchMOM = (
    <Card>
      <CardHeader title="Arch Kick-off Meeting" sx={{ mb: 3 }} />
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
          <Field.DatePicker name="fields.archKOMDate" label="Meeting Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Minutes of the Meeting
        </Typography>

        <Field.Editor name="Notes" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
      </Stack>
    </Card>
  );

  const renderMEPMOM = (
    <Card>
      <CardHeader title="MEP Kick-off Meetingrch Kick-off Meeting" sx={{ mb: 3 }} />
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
          <Field.DatePicker name="fields.mepKOMDate" label="Meeting Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Minutes of the Meeting
        </Typography>

        <Field.Editor name="Notes2" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
      </Stack>
    </Card>
  );

  const renderConfirmation = (
    <Card>
      <CardHeader title="Acknowledged by" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Tenant Assigned Representative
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
          <Field.Text name="TARName" label="TAR" disabled />

          <Field.DatePicker name="fields.tarAcknowledgementDate" label="Acknowledgement Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          {!currentFormKOM ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved description='' />
        {renderArchMOM}
        {renderMEPMOM}
        {renderConfirmation}
        {renderActions}
      </Stack>
    </Form>
  );
}
