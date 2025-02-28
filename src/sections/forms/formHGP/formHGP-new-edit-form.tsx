import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IFormHGP, FormHGPSchema, type FormHGPSchemaType } from 'src/types/forms/formHGP';

import { useMemo, useCallback, useEffect } from 'react';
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
import FormInformation from '../shared/FormInformation';
import { getFiles } from 'src/utils/get-files';

const FILES = [

];

type Props = {
  currentFormHGP?: IFormHGP;
  unitNo?: string;
};

export default function FormHGPNewEditForm({ currentFormHGP, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentFormHGP),
      ...{
        fields: currentFormHGP?.fields || {
          photoReference: '',
          rddComments: '',
        },
      },
    }),
    [currentFormHGP]
  );

  const methods = useForm<FormHGPSchemaType>({
    resolver: zodResolver(FormHGPSchema),
    defaultValues,
  });

  const router = useRouter();

  const {
    reset,
    watch,
    getValues,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const fetchFiles = async () => {

    if (currentFormHGP) {
      const files = await getFiles([
        getValues().fields.photoReference
      ]);

      if (Array.isArray(files)) {
        // @ts-ignore
        setValue('photoReference', files);
      } 

    }

  }

  useEffect(() => {
    fetchFiles();
  }, []);

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentFormHGP ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.product.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      const newFile = Object.assign(file, { preview: URL.createObjectURL(file) });

      if (file) {
        setValue('fields.photoReference', newFile as any, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleRemoveFile = useCallback(() => {
    // setValue('photoReference', null)
  }, []);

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

  const renderHoardingGraphics = (
    <Card>
      <CardHeader title="Hoarding Graphics Design" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Conditions:
        </Typography>
        {/* <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          <ul>
            <li>1.</li>
            <li>2. </li>
            <li>3. </li>
          </ul>
        </Typography>

        <Divider /> */}

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Photo Reference</Typography>
          <Field.Upload
            name="photoReference"
            multiple
            disabled
            maxSize={3145728}
            onDrop={handleDrop}
            onDelete={handleRemoveFile}
          />

          {/* {currentFormHGP && (
            <iframe
              title="Photo Reference"
              src={currentFormHGP?.fields.photoReference + "#toolbar=0"}
              width="100%"
              height="500"
            />
          )} */}
        </Stack>
      </Stack>
    </Card>
  );

  const renderRDDComments = (
    <Card>
      <CardHeader title="RDD Comments" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="fields.rddComments" label="Comments/Remarks" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          {!currentFormHGP ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved description="HOARDING GRAPHICS AND PAYMENT" />
        {renderHoardingGraphics}
        {renderRDDComments}
        {renderActions}
      </Stack>
    </Form>
  );
}
