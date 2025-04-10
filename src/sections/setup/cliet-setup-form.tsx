import { Box, Card, Stack, Divider, CardHeader, Button, Typography } from '@mui/material';
import { LoadingButton } from '@mui/lab';

import { useForm } from 'react-hook-form';

import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { UploadBox } from 'src/components/upload';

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
      <CardHeader title="Development Setup" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Development
        </Typography>
        <Field.Text name="development" label="Development" disabled />
        <Field.Text name="address" label="Address" disabled />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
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

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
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
          {/* <UploadBox
            placeholder={
              <Box
                sx={{
                  gap: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                  color: 'text.disabled',
                  flexDirection: 'column',
                }}
              >
                <Iconify icon="eva:cloud-upload-fill" width={40} />
                <Typography variant="body2">Upload file</Typography>
              </Box>
            }
            sx={{
              py: 2.5,
              width: 'auto',
              height: 'auto',
              borderRadius: 1.5,
            }}
          /> */}
          {<Field.Upload name="fileReference" multiple maxSize={3145728} />}
        </Box>
      </Stack>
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
