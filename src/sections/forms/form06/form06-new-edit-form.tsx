// import {useGetForms} from "../../api/form";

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

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm06, Form06Schema, type Form06SchemaType } from 'src/types/forms/form06';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { TAR_DESIGNATION, TAR_VALUE } from '@units/GF-09/default';
import { Alert } from '@mui/material';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm06?: IForm06;
  unitNo?: string;
};

export default function Form06NewEditForm({ currentForm06, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm06),
      ...{
        fields: currentForm06?.fields || {
          file: '',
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
          checklist17: false,
          checklist18: false,
          checklist19: false,
          checklist20: false,
          checklist21: false,
          checklist22: false,
          checklist23: false,
          checklist24: false,
          checklist25: false,
          checklist26: false,
          checklist27: false,
          checklist28: false,
          checklist29: false,
          checklist30: false,
          checklist31: false,
          checklist32: false,
          checklist33: false,
          checklist34: false,
          checklist35: false,
          checklist36: false,
          checklist37: false,
          checklist38: false,
          checklist39: false,
          checklist40: false,
          rddComments: '',
          tarApprovalDate: '',
        },
      },
    }),
    [currentForm06]
  );

  const isApproved = currentForm06?.recordStatus === "APPROVED" || currentForm06?.recordStatus === "REJECTED";

  const methods = useForm<Form06SchemaType>({
    resolver: zodResolver(Form06Schema),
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

  useEffect(() => {
    reset(defaultValues);
  }, [currentForm06, reset, defaultValues]);

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      const newFile = Object.assign(file, { preview: URL.createObjectURL(file) });

      if (file) {
        setValue('fields.file', newFile as any, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleRemoveFile = useCallback(() => {
    // setValue('photoReference', null)
  }, []);

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm06 ? 'Update success!' : 'Create success!');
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
          <Field.DatePicker name="Date" label="Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderSubmittalChecklist = (
    <Card>
      <CardHeader title="Submittal Checklist" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Conditions:
        </Typography>
        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          <ul>
            <li>
              1. Minimum requirements as indicated by an asterisk (*) for a submission to be
              accepted as per Lease.
            </li>
            <li>2. All changes on revised submission to be highlighted.</li>
            <li>3. Please see attached addendum to consider in submitting the design</li>
          </ul>
        </Typography>

        <Divider />

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Note: Following are mandatory DESIGN CHECKLIST to be ticked with ALL applicable drawings
          submitted in the package. Only COMPLETE submission will be accepted for review. Please
          ensure to re-check for any missing details before sending the file/submission package to
          avoid rejection and delays due to non-compliance.
        </Typography>

        <Divider />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist1"
          label="1 Set of all drawings soft copy in PDF format"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist2" label="1 Set of Arch. Drawings" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist3"
          label="All Drawings are fully dimensioned (metric) with grid lines"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist4"
          label="Line shops and restaurants use: 1/50 scale"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist5" label="Anchors and mini-majors : 1/100 scale" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist6" label="Drawings are clearly referenced" />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Common drawings required for all unit
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist7"
          label="Coordinated Reflected Ceiling Layout (incl. all above ceiling layout)"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist8" label="Small Power Layout*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist9" label="Lighting layout*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist10" label="Power Load Distribution Schedule*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist11" label="Power Single Line diagram*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist12" label="Emergency Lighting Layout*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist13" label="Telephone and Data layout *" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist14"
          label="Fire Alarm Layout - below & above ceiling*"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist15" label="Fire alarm schematic" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist16"
          label="Firefighting Layout - below & above ceiling *"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist17"
          label="HVAC Layout* including FCU/AHU chilled water ducting"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist18" label="Heat Load Calculation*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist19" label="Water Piping layout*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist20" label="Drainage Piping layout*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist21" label="Others" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist22" label="TVR (Form 07)* (if any)" />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          For F&B/Café Units (in addition to above)
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.checklist23" label="Heat Load for kitchen*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist24" label="Kitchen hood drawing and calculations*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist25" label="Ventilation layout*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist26" label="Ventilation Schematic Diagram*" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist27"
          label="Kitchen hood fire suppression system layout*"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist28" label="LPG Piping distribution layout*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist29" label="Kitchen equipment layout*" />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Roof Access units and Anchors units only (in addition to above)
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist30"
          label="Chilled water piping layout inside unit *"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist31"
          label="Essential Power/ Central Battery system Layout*"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist32" label="Roof small power layout*" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist33"
          label="Roof HVAC Layout* (ducting and chilled water)"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist34" label="Smoke extract distribution layout*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist35" label="Security/CCTV/PAVA System Layout" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist36" label="HVAC Equipment selections*" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist37" label="Electrical Equipment technical details" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist38"
          label="Firefighting Equipment technical specs submissions"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist39"
          label="Fire Alarm Equipment technical specs submissions*"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist40" label="Others" />
      </Stack>
    </Card>
  );

  const renderFileUpload = (
    <Card>
      <CardHeader title="MEP Detail Design Upload" sx={{ mb: 3 }} />
      <Divider />

      <Field.Upload
        name="photoReference"
        multiple
        maxSize={3145728}
        onDrop={handleDrop}
        onDelete={handleRemoveFile}
      />
    </Card>
  );

  const renderRDDComments = (
    <Card>
      <CardHeader title="RDD Comments/ Review Status" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text disabled name="fields.rddComments" label="Comments/Remarks" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderTARRequest = (
    <Card>
      <CardHeader title="Submitted by" sx={{ mb: 3 }} />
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
          <Field.Text name="TARDesignation" value={TAR_DESIGNATION} label="Designation" disabled />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled
            value={"Approved"}
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.tarApprovalDate" label="Approval Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm06 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );
  
  const errorCard = (message:string) => {

    if (!message) return null;

    return (
      <Alert severity="error">
        {message}
      </Alert>
    );
  }

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {errorCard(currentForm06?.fields.rddComments || "")}
        <FormInformation isApproved={isApproved} description="MEP DETAIL DESIGN SUBMISSION LIST" />
        {renderSubmittalChecklist}
        {renderFileUpload}
        {renderRDDComments}
        {renderTARRequest}
        {renderActions}
      </Stack>
    </Form>
  );
}
