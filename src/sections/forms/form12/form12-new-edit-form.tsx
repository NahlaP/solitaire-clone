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

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm12, Form12Schema, type Form12SchemaType } from 'src/types/forms/form12';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm12?: IForm12;
  unitNo?: string;
};

export default function Form12NewEditForm({ currentForm12, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm12),
      ...{
        fields: currentForm12?.fields || {
          drainageConnectionChecklist: false,
          drainageConnectionSubChecklist1: false,
          drainageConnectionSubChecklist2: false,
          drainageConnectionSubChecklist3: false,
          waterSupplyConnectionChecklist: false,
          waterSupplyConnectionSubChecklist1: false,
          waterSupplyConnectionSubChecklist2: false,
          waterSupplyConnectionSubChecklist3: false,
          waterSupplyConnectionSubChecklist4: false,
          energisingTenantDBChecklist: false,
          energisingTenantDBSubChecklist1: false,
          energisingTenantDBSubChecklist2: false,
          fireAlarmConnectionChecklist: false,
          fireAlarmConnectionSubChecklist1: false,
          fireAlarmConnectionSubChecklist2: false,
          fireFightingChecklist: false,
          fireFightingSubChecklist1: false,
          fireFightingSubChecklist2: false,
          chilledWaterConnectionChecklist: false,
          chilledWaterConnectionSubChecklist1: false,
          chilledWaterConnectionSubChecklist2: false,
          chilledWaterConnectionSubChecklist3: false,
          lpgChecklist: false,
          lpgSubChecklist1: false,
          lpgSubChecklist2: false,
          lpgSubChecklist3: false,
          rddConfirmationDate: '',
          landLordName: '',
          landLordConfirmationDate: '',
        },
      },
    }),
    [currentForm12]
  );

  const isApproved = currentForm12?.recordStatus === "APPROVED";

  const methods = useForm<Form12SchemaType>({
    resolver: zodResolver(Form12Schema),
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
      toast.success(currentForm12 ? 'Update success!' : 'Create success!');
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

          <Field.DatePicker name="Date" label="Date" disabled={isApproved} />
        </Box>
      </Stack>
    </Card>
  );

  const renderConnectionChecklist = (
    <Card>
      <CardHeader
        title="WE GIVE 48 HOURS NOTICE THAT THE FOLLOWING WILL BE AVAILABLE FOR INSPECTION"
        subheader=" Connection to Landlord's System must be witnessed by LL PM-FM Team"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          REQUIREMENTS (To Attach with LL-PM/FM Approved Form 10)
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.drainageConnectionChecklist" label="Drainage Connection" />

        <Field.Checkbox disabled={isApproved}
          name="fields.drainageConnectionSubChecklist1"
          label="Drainage pipe network photos"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.drainageConnectionSubChecklist2"
          label="Gravity and flow test report for 24 hours with time stamped before & after photos"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.drainageConnectionSubChecklist3"
          label="Drainage & Water Undertaking letter on Tenant's letterhead"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Checkbox disabled={isApproved}
          name="fields.waterSupplyConnectionChecklist"
          label={
            <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
              Water Supply Connection
            </Typography>
          }
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.waterSupplyConnectionSubChecklist1"
          label="Pressure test report @ 10 Bar for 24 hours with time stamped before & after photos"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.waterSupplyConnectionSubChecklist2"
          label="Pressure gauge photos"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.waterSupplyConnectionSubChecklist3"
          label="Calibration Certificate for Pressure Gauge"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.waterSupplyConnectionSubChecklist4"
          label="Chlorination Lab test report / certificate"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Checkbox disabled={isApproved} name="fields.energisingTenantDBChecklist" label="Energising Tenant's DB" />

        <Field.Checkbox disabled={isApproved}
          name="fields.energisingTenantDBSubChecklist1"
          label="Megger/Cold test report"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.energisingTenantDBSubChecklist2"
          label="Insulation Resistance and Continuity Test Certificate"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Checkbox disabled={isApproved} name="fields.fireAlarmConnectionChecklist" label="Fire Alarm Connection" />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmConnectionSubChecklist1"
          label="Fire Alarm Continuity test"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmConnectionSubChecklist2"
          label="Programming, testing and commissioning certificate from service provider"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireFightingChecklist"
          label="Fire Fighting - SPR Connection ZCV Valve Opening"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireFightingSubChecklist1"
          label="Pressure test report @ 12 Bar for 24 hours with time stamped before & photos"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireFightingSubChecklist2"
          label="Calibrations Certificate for Pressure Gauge"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Checkbox disabled={isApproved}
          name="fields.chilledWaterConnectionChecklist"
          label="Chilled Water Connection CHW Valve Opening"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.chilledWaterConnectionSubChecklist1"
          label="Pressure test report @ 14 Bar for 24 hours with time stamped before and after photos"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.chilledWaterConnectionSubChecklist2"
          label="Calibration Certificate for Pressure Gauge"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.chilledWaterConnectionSubChecklist3"
          label="Chilled Water Network Flushing Analysis Report by LL service provider"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Field.Checkbox disabled={isApproved} name="fields.lpgChecklist" label="lpg" />

        <Field.Checkbox disabled={isApproved} name="fields.lpgSubChecklist1" label="CD Certificate / Mall NOC" />

        <Field.Checkbox disabled={isApproved}
          name="fields.lpgSubChecklist2"
          label="Pressure Test Certificate from 3rd party"
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.lpgSubChecklist3"
          label="Copy of Tenant lpg supply agreement"
        />
      </Stack>
    </Card>
  );

  const renderRDDEndorsement = (
    <Card>
      <CardHeader title="Retail Design Delivery & Endorsement" sx={{ mb: 3 }} />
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
          <Field.Text name="RDDName" label="RDD Manager" disabled />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            disabled={isApproved}
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.rddConfirmationDate" label="Confirmation Date" disabled={isApproved} />
        </Box>
      </Stack>
    </Card>
  );

  const renderLandLordTeamApproval = (
    <Card>
      <CardHeader title="Landlord  PM-FM Team Approval" sx={{ mb: 3 }} />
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
          <Field.Text name="fields.landLordName" label="LL PM/FM Manager" disabled />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value={"Approved"}
            disabled={isApproved}
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker name="fields.landlordConfirmationDate" label="Confirmation Date" disabled={isApproved} />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm12 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved={isApproved} description="SERVICE CONNECTION/ENERGIZATION REQUEST" />
        {renderConnectionChecklist}
        {renderRDDEndorsement}
        {renderLandLordTeamApproval}
        {renderActions}
      </Stack>
    </Form>
  );
}
