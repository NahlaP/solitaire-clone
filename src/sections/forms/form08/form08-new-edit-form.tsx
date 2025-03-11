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
import { type IForm08, Form08Schema, type Form08SchemaType } from 'src/types/forms/form08';
import { TAR_DESIGNATION, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm08?: IForm08;
  unitNo?: string;
};

export default function Form08NewEditForm({ currentForm08, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm08),
      ...{
        fields: currentForm08?.fields || {
          civilChecklist1: false,
          civilChecklist2: false,
          civilChecklist3: false,
          civilChecklist4: false,
          civilChecklist5: false,
          civilChecklist6: false,
          civilChecklist7: false,
          civilChecklist8: false,
          civilChecklist9: false,
          civilChecklist10: false,
          civilChecklist11: false,
          civilChecklist12: false,
          civilChecklist13: false,
          civilComments1: '',
          civilComments2: '',
          civilComments3: '',
          civilComments4: '',
          civilComments5: '',
          civilComments6: '',
          civilComments7: '',
          civilComments8: '',
          civilComments9: '',
          civilComments10: '',
          civilComments11: '',
          civilComments12: '',
          civilComments13: '',
          fireSafetyChecklist1: false,
          fireSafetyChecklist2: false,
          fireSafetyChecklist3: false,
          fireSafetyChecklist4: false,
          fireSafetyChecklist5: false,
          fireSafetyChecklist6: false,
          fireSafetyChecklist7: false,
          fireSafetyChecklist8: false,
          fireSafetyChecklist9: false,
          fireSafetyChecklist10: false,
          fireSafetyComments1: '',
          fireSafetyComments2: '',
          fireSafetyComments3: '',
          fireSafetyComments4: '',
          fireSafetyComments5: '',
          fireSafetyComments6: '',
          fireSafetyComments7: '',
          fireSafetyComments8: '',
          fireSafetyComments9: '',
          fireSafetyComments10: '',
          mechanicalChecklist1: false,
          mechanicalChecklist2: false,
          mechanicalChecklist3: false,
          mechanicalChecklist4: false,
          mechanicalChecklist5: false,
          mechanicalChecklist6: false,
          mechanicalComments1: '',
          mechanicalComments2: '',
          mechanicalComments3: '',
          mechanicalComments4: '',
          mechanicalComments5: '',
          mechanicalComments6: '',
          electricalChecklist1: false,
          electricalChecklist2: false,
          electricalChecklist3: false,
          electricalChecklist4: false,
          electricalChecklist5: false,
          electricalComments1: '',
          electricalComments2: '',
          electricalComments3: '',
          electricalComments4: '',
          electricalComments5: '',
          plumbingChecklist1: false,
          plumbingChecklist2: false,
          plumbingChecklist3: false,
          plumbingChecklist4: false,
          plumbingChecklist5: false,
          plumbingChecklist6: false,
          plumbingChecklist7: false,
          plumbingComments1: '',
          plumbingComments2: '',
          plumbingComments3: '',
          plumbingComments4: '',
          plumbingComments5: '',
          plumbingComments6: '',
          plumbingComments7: '',
          othersChecklist1: false,
          othersChecklist2: false,
          othersChecklist3: false,
          othersComments1: '',
          othersComments2: '',
          othersComments3: '',
          tarDesignation: '',
          tarConfirmationDate: '',
          rddDesignation: '',
          rddConfirmationDate: '',
        },
      },
    }),
    [currentForm08]
  );

  const isApproved = currentForm08?.recordStatus === "APPROVED";

  const methods = useForm<Form08SchemaType>({
    resolver: zodResolver(Form08Schema),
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
      toast.success(currentForm08 ? 'Update success!' : 'Create success!');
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
          <Field.Text disabled={isApproved} name="tenantDetails.shop" label="Shop Name" />
          <Field.Text disabled={isApproved} name="unitDetails.unitNumber" label="Unit Number" />

          <Field.Text disabled={isApproved} name="unitDetails.floor" label="Location" />
          <Field.Autocomplete
            name="TenancyType"
            label="Tenancy Type"
            autoHighlight
            disabled
            value="Line"
            options={['Line', 'F&B', 'Anchor']}
          />

          <Field.DatePicker name="Date" label="Date" disabled />
          <Field.DatePicker name="HandOverDate" label="Handover Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderHandoverChecklist = (
    <Card>
      <CardHeader
        title="Handover Checklist of Landlord Provisions to Tenant"
        subheader="Please check applicable Provisions"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Civil
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.civilChecklist1" label="1. Columns" />
        <Field.Text disabled={isApproved} name="fields.civilComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.civilChecklist2" label="2. Demise Pier" />
        <Field.Text disabled={isApproved} name="fields.civilComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.civilChecklist3" label="3. Ceiling; Post-Tension markings" />
        <Field.Text disabled={isApproved} name="fields.civilComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.civilChecklist4"
          label="4. Flooring; SS Transition Strip At Demise Line"
        />
        <Field.Text disabled={isApproved} name="fields.civilComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.civilChecklist5" label="5. Expansion Joint Sealed" />
        <Field.Text disabled={isApproved} name="fields.civilComments5" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.civilChecklist6"
          label="6. Floor, Walls, Ceiling Penetrations Closed; Fire-Stop"
        />
        <Field.Text disabled={isApproved} name="fields.civilComments6" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.civilChecklist7"
          label="7. Walls sealed to demising pier shopfront"
        />
        <Field.Text disabled={isApproved} name="fields.civilComments7" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.civilChecklist8"
          label="8. Establish line of mall bulkhead ceiling frame with gypsum upstand along with
                shopfront demise line"
        />
        <Field.Text disabled={isApproved} name="fields.civilComments8" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.civilChecklist9"
          label="9. Demise wall for cinema screens and branding"
        />
        <Field.Text disabled={isApproved} name="fields.civilComments9" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.civilChecklist10" label="10. Service Lift" />
        <Field.Text disabled={isApproved} name="fields.civilComments10" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.civilChecklist11"
          label="11. BOH Service Door and Ironmongery Installed"
        />
        <Field.Text disabled={isApproved} name="fields.civilComments11" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.civilChecklist12" label="12. Roof Plinth" />
        <Field.Text disabled={isApproved} name="fields.civilComments12" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.civilChecklist13" label="13. Others:" />
        <Field.Text disabled={isApproved} name="fields.civilComments13" label="Comments/Remarks" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Life Safety
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.fireSafetyChecklist1" label="1. Fire Alarm IFU" />
        <Field.Text disabled={isApproved} name="fields.fireSafetyComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireSafetyChecklist2"
          label="2. Sprinkler Stub-out with Sealant"
        />
        <Field.Text disabled={isApproved} name="fields.fireSafetyComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireSafetyChecklist3"
          label="3. Single Layer Upright Sprinkler"
        />
        <Field.Text disabled={isApproved} name="fields.fireSafetyComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.fireSafetyChecklist4" label="4. Exit Light" />
        <Field.Text disabled={isApproved} name="fields.fireSafetyComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.fireSafetyChecklist5" label="5. Smoke Detectors" />
        <Field.Text disabled={isApproved} name="fields.fireSafetyComments5" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.fireSafetyChecklist6" label="6. Manual Call Point" />
        <Field.Text disabled={isApproved} name="fields.fireSafetyComments6" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.fireSafetyChecklist7" label="7. Fire Alarm Sounder" />
        <Field.Text disabled={isApproved} name="fields.fireSafetyComments7" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireSafetyChecklist8"
          label="8. FHR Stub-out(Anchor Unit Only)"
        />
        <Field.Text disabled={isApproved} name="fields.fireSafetyComments8" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireSafetyChecklist9"
          label="9. Smoke Extract and Make-Up Air Duct (Anchor unit)"
        />
        <Field.Text disabled={isApproved} name="fields.fireSafetyComments9" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.fireSafetyChecklist10" label="10. Others:" />
        <Field.Text disabled={isApproved}
          name="fields.fireSafetyComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Mechanical
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.mechanicalCheklist1"
          label="1. CHW Stub-out (BTU Meter for Anchor Unit Only)"
        />
        <Field.Text disabled={isApproved} name="fields.mechanicalComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.mechanicalChecklist2"
          label="2. Condensate Drain Stubout with isulation"
        />
        <Field.Text disabled={isApproved} name="fields.mechanicalComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.mechanicalChecklist3"
          label="3. Fresh Air and General Exhaust Duct with VCD and Fire Damper"
        />
        <Field.Text disabled={isApproved} name="fields.mechanicalComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.mechanicalChecklist4"
          label="4. Kitchen Exhaust and Make-Up Air Duct"
        />
        <Field.Text disabled={isApproved} name="fields.mechanicalComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.mechanicalChecklist5" label="5. LPG Stub-out" />
        <Field.Text disabled={isApproved} name="fields.mechanicalComments5" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.mechanicalChecklist6" label="6. Others:" />
        <Field.Text disabled={isApproved} name="fields.mechanicalComments6" label="Comments/Remarks" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Electrical
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.electricalChecklist1" label="1. TP Isolator" />
        <Field.Text disabled={isApproved} name="fields.electricalComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.electricalChecklist2"
          label="2. ONTC Box & Cabling(Fibre Optic)"
        />
        <Field.Text disabled={isApproved} name="fields.electricalComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.electricalChecklist3"
          label="3. Power & Control Cable Containment for ECU & FAHU(F&B Units)"
        />
        <Field.Text disabled={isApproved} name="fields.electricalComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.electricalChecklist4"
          label="4. Essential Power(Anchor Unit)"
        />
        <Field.Text disabled={isApproved} name="fields.electricalComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.electricalChecklist5" label="5. Others:" />
        <Field.Text disabled={isApproved} name="fields.electricalComments5" label="Comments/Remarks" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Plumbing
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.plumbingChecklislt1"
          label="1. Water Supply Stub-out/ Grey Water Supple for Anchor"
        />
        <Field.Text disabled={isApproved} name="fields.plumbingComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.plumbingChecklist2" label="2. Kitchen Waste Pipe Stub-out" />
        <Field.Text disabled={isApproved} name="fields.plumbingComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.plumbingChecklist3" label="3. Water Pipe Stub-out" />
        <Field.Text disabled={isApproved} name="fields.plumbingComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.plumbingChecklist4" label="4. Soil Pipe Stub-out" />
        <Field.Text disabled={isApproved} name="fields.plumbingComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.plumbingChecklist5" label="5. Vent Pipe Stub-out" />
        <Field.Text disabled={isApproved} name="fields.plumbingComments5" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.plumbingChecklist6" label="6. CDP Stub-out" />
        <Field.Text disabled={isApproved} name="fields.plumbingComments6" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.plumbingChecklist7" label="6. Others:" />
        <Field.Text disabled={isApproved} name="fields.plumbingComments7" label="Comments/Remarks" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Miscellaneous/ Others
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.othersChecklist1" label="1. Hoarding in good condition" />
        <Field.Text disabled={isApproved} name="fields.othersComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.othersChecklist2" label="2. Hoarding Unit key handed over" />
        <Field.Text disabled={isApproved} name="fields.othersComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.othersChecklist3" label="3. Others:" />
        <Field.Text disabled={isApproved} name="fields.othersComments3" label="Comments/Remarks" multiline rows={1} />
      </Stack>
    </Card>
  );

  const renderConfirmation = (
    <Card>
      <CardHeader
        title="*Confirmation/ Approval of Unit Handover"
        subheader="TAR and Landlord Details"
        sx={{ mb: 3 }}
      />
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
          <Field.Text disabled={isApproved} name="TARName" value={TAR_VALUE} label="TAR" />
          <Field.Text disabled={isApproved} name="fields.tarDesignation" value={TAR_DESIGNATION} label="Designation" />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.tarConfirmationDate" disabled={isApproved} label="Confirmation Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Landlord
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
          <Field.Text disabled={isApproved} name="LandlordName" label="Landlord Representative(RDD)" />
          <Field.Text disabled={isApproved} name="fields.rddDesignation" label="Designation" />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled={isApproved} name="fields.rddConfirmationDate" label="Confirmation Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          *The confirming parties have inspected the above unit and confirm the unit is
          substantially complete for fit out works to commence in accordance with executed lease.
        </Typography>

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          **The tenant and nominated designer/contractor undertake responsibility to conduct
          thorough site survey and verification of LODs against actual site provistions for
          accuracy.
        </Typography>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm08 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved={isApproved} description="UNIT HANDOVER CHECKLIST RECORD" />
        {renderHandoverChecklist}
        {renderConfirmation}
        {renderActions}
      </Stack>
    </Form>
  );
}
