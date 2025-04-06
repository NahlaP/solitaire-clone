import { Box, Card, Stack, Divider, CardHeader, Button, Typography } from '@mui/material';
import { LoadingButton } from '@mui/lab';

import { useForm } from 'react-hook-form';

import { Form, Field } from 'src/components/hook-form';

export default function NewClientForm() {
  const methods = useForm({
    // defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const renderClientSetup = (
    <Card>
      <CardHeader title="Client Setup">
        <Divider />

        <Stack spacing={3} sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Development
          </Typography>
          <Field.Text name="development" label="Development" disabled />
          <Field.Text name="address" label="Address" disabled />

          <Divider sx={{ borderStyle: 'dashed' }} />

          <Typography variant="h6" sx={{ mb: 0.5 }}>
            RDD Lead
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
            <Field.Text name="firstName" label="First Name" />
            <Field.Text name="lastName" label="Last Name" />
            <Field.Text name="email" label="Email" />
            <Field.Text name="contactNumber" label="Contact Number" />
          </Box>
          <Field.Text name="address" label="Address" />

          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Units
          </Typography>

          <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
            Conditions:
          </Typography>

          <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
            1. File must be in excel spreadsheet.
          </Typography>
          <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
            2. File must have a maximum size of ____ mb.
          </Typography>

          <Box sx={{ px: 3 }}>
            <Field.Upload name="fileReference" multiple maxSize={3145728} />
          </Box>
        </Stack>
      </CardHeader>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large">
          Submit
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderClientSetup}
        {renderActions}
      </Stack>
    </Form>
  );
}
