// import {useGetForms} from "../../api/form";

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
import { type IForm09, Form09Schema, type Form09SchemaType } from 'src/types/forms/form09';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm09?: IForm09;
  unitNo?: string;
};

export default function Form09NewEditForm({ currentForm09, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm09),
      ...{
        fields: currentForm09?.fields || {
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
          rddRemarks: '',
          rddComments: '',
          tarConfirmationDate: '',
          rddConfirmationDate: '',
        },
      },
    }),
    [currentForm09]
  );

  const isApproved = currentForm09?.recordStatus === "APPROVED";

  const methods = useForm<Form09SchemaType>({
    resolver: zodResolver(Form09Schema),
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
      toast.success(currentForm09 ? 'Update success!' : 'Create success!');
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
            disabled
            value="Line"            
            options={['Line', 'F&B', 'Anchor']}
          />
          <Field.DatePicker disabled  name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderPMRChecklist = (
    <Card>
      <CardHeader
        title="Pre-Mobilization Requirement Checklist"
        subheader="Site Mobilization NOC will be issued only upon completion of the above list of requirements"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Checkbox disabled={isApproved} name="fields.checklist1" label="Design Approval" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist2"
          label="Undated Fit-out Security cheque SAR 25K (Line units) / SAR 35K (FB & Units with WD)
                SAR 50K (Anchor) issued by Main Contractor in the name of AL MARQAB INVESTMENT COMPANY"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist3"
          label="Contractor`s All Risks Insurance with 5M TPL and Workmen`s compensation Certificate Copy"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist4"
          label="Temporary Power and Water connection Fees (if applicable)"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist5"
          label="Fit-out Work Method Statement and Risks Assessment - MSRA (full scope)"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist6" label="HSE Safety Induction Certificate" />

        <Field.Checkbox disabled={isApproved} name="fields.checklist7" label="Contractor`s HSE Plan" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist8"
          label="HSE Certified Personel`s Valid ID or Certificate"
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist9" label="Program of Works" />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist10"
          label="Landlord`s Work Permit Application (Fit-out Work Permit and Hot-work Permit)"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist11"
          label="Municipality/Civil Defense Approved Drawings (Submission Reference No./Proof of
                Application)"
        />

        <Field.Text name="fields.rddRemarks" label="RDD Comments/Remarks" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderTAR = (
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
          <Field.Text name="TARName" value={TAR_VALUE} label="Tenant Authorized Representative(TAR)" disabled={isApproved} />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker name="fields.tarConfirmationDate" label="Confirmation Date" disabled={isApproved} />
        </Box>
      </Stack>
    </Card>
  );

  const renderRDD = (
    <Card>
      <CardHeader title="Received by" sx={{ mb: 3 }} />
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
          <Field.DatePicker name="fields.rddConfirmationDate" label="Confirmation Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm09 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved={isApproved} description="UNIT HANDOVER CHECKLIST RECORD" />
        {renderPMRChecklist}
        {renderTAR}
        {renderRDD}
        {renderActions}
      </Stack>
    </Form>
  );
}
