import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm13, Form13Schema, type Form13SchemaType } from 'src/types/forms/form13';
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
import Form13AMergeEditForm from './form13a-merge-view';

type Props = {
  currentForm13?: IForm13;
  unitNo?: string;
};

export default function Form13NewEditForm({ currentForm13, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm13),
      ...{
        fields: currentForm13?.fields || {
          safetyEquipmentChecklist1: false,
          safetyEquipmentChecklist2: false,
          safetyEquipmentChecklist3: false,
          safetyEquipmentChecklist4: false,
          hoardingConditionChecklist1: false,
          hoardingConditionChecklist2: false,
          hoardingConditionChecklist3: false,
          hoardingConditionChecklist4: false,
          housekeepingChecklist1: false,
          housekeepingChecklist2: false,
          housekeepingChecklist3: false,
          damageToPropertyChecklist1: false,
          damageToPropertyChecklist2: false,
          damageToPropertyChecklist3: false,
          constructionDefectsChecklist1: false,
          constructionDefectsChecklist2: false,
          constructionDefectsChecklist3: false,
          unsafeEquipmentChecklist1: false,
          unsafeEquipmentChecklist2: false,
          unsafeEquipmentChecklist3: false,
          dangerousPractices: '',
          inspectionByName: '',
          remainingCorrectiveAction: '',
          inspectionDate: '',
          noticeIssuedByName: '',
          noticeDate: '',
          tarConfirmationDate: '',
        },
      },
    }),
    [currentForm13]
  );

  const methods = useForm<Form13SchemaType>({
    resolver: zodResolver(Form13Schema),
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
      toast.success(currentForm13 ? 'Update success!' : 'Create success!');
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

  const renderDefaultChecklist = (
    <Card>
      <CardHeader
        title="Details of Default"
        subheader="As per the terms of your lease, you must take immediate action to correct the default described below. Failure to do so within the time period indicated herein, corrective action on behalf of the Landlord will be taken and all costs associated will be payable by the tenant."
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Safety Equipment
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
          <Field.Checkbox name="fields.safetyEquimpentChecklist1" label="Helmet" />

          <Field.Checkbox name="fields.safetyEquimpentChecklist2" label="Safety Shoes" />

          <Field.Checkbox name="fields.safetyEquimpentChecklist3" label="Eye Protection" />

          <Field.Checkbox name="fields.safetyEquimpentChecklist4" label="Safety Harness" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Hoarding Condition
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
          <Field.Checkbox name="fields.hoardingConditionChecklist1" label="Damaged" />

          <Field.Checkbox name="fields.hoardingConditionChecklist2" label="Not Secured" />

          <Field.Checkbox name="fields.hoardingConditionChecklist3" label="No signage" />

          <Field.Checkbox
            name="fields.hoardingConditionChecklist4"
            label="Relevant Notices posted"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          housekeeping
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
          <Field.Checkbox name="fields.housekeepingChecklist1" label="Untidy" />

          <Field.Checkbox name="fields.housekeepingChecklist2" label="Unsafe" />

          <Field.Checkbox name="fields.housekeepingChecklist3" label="Debris or Rubbish Removal" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Damages to Property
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
          <Field.Checkbox name="fields.damageToPropertyChecklist1" label="Property of Landlord" />

          <Field.Checkbox
            name="fields.damageToPropertyChecklist2"
            label="Property of other tenant"
          />

          <Field.Checkbox
            name="fields.damageToPropertyChecklist3"
            label="Property of Statury Authority"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Construction Defects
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
          <Field.Checkbox
            name="fields.constructionDefectsChecklist1"
            label="Not as Landlord approved drawings"
          />

          <Field.Checkbox
            name="fields.constructionDefectsChecklist2"
            label="Not as Landlord approved materials"
          />

          <Field.Checkbox name="fields.constructionDefectsChecklist3" label="Others" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Unsafe Equipments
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
          <Field.Checkbox name="fields.unsafeEquipmentChecklist1" label="Scaffolding" />

          <Field.Checkbox name="fields.unsafeEquipmentChecklist2" label="Electrical Tools" />

          <Field.Checkbox name="fields.unsafeEquipmentChecklist3" label="Power Leads" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Text name="dangerousPractices" label="Dangerous Practices" multiline rows={4} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Text
          name="Rectification"
          label="Description of Damage and Required Rectification"
          multiline
          rows={4}
        />
      </Stack>
    </Card>
  );

  const renderReInspection = (
    <Card>
      <CardHeader title="Re-Inspection" sx={{ mb: 3 }} />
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
          <Field.Text name="fields.inspectionByName" label="Inspected by" />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={['Approved', 'Not Approved']}
          />

          <Field.Text name="Status" label="Status as Default" />

          <Field.DatePicker name="fields.inspectionDate" label="Inspection Date" />
        </Box>

        <Field.Text
          name="fields.remainingCorrectiveAction"
          label="Remaining Corrective Action(if required)"
          multiline
          rows={4}
        />
      </Stack>
    </Card>
  );

  const renderDefaultNoticeStatus = (
    <Card>
      <CardHeader title="Default Notice Status" sx={{ mb: 3 }} />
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
          <Field.Text name="fields.noticeIssuedByName" label="Notice Issued by" />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.noticeDate" label="Notice Date" />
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
          <Field.Text name="TARName" label="Notice Received By(TENANT/TAR)" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          {!currentForm13 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderLease}
        {renderDefaultChecklist}
        {renderReInspection}
        {renderDefaultNoticeStatus}
        <Form13AMergeEditForm />
        {renderActions}
      </Stack>
    </Form>
  );
}
