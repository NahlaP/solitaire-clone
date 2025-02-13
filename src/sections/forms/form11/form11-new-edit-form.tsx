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
import { type IForm11, Form11Schema, type Form11SchemaType } from 'src/types/forms/form11';

type Props = {
  currentForm11?: IForm11;
  unitNo?: string;
};

export default function Form11NewEditForm({ currentForm11, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm11),
      ...{
        fields: currentForm11?.fields || {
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
          civilChecklist14: false,
          civilChecklist15: false,
          civilChecklist16: false,
          civilChecklist17: false,
          civilChecklist18: false,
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
          civilComments14: '',
          civilComments15: '',
          civilComments16: '',
          civilComments17: '',
          civilComments18: '',
          fireFightingSystemChecklist1: false,
          fireFightingSystemChecklist2: false,
          fireFightingSystemChecklist3: false,
          fireFightingSystemChecklist4: false,
          fireFightingSystemChecklist5: false,
          fireFightingSystemChecklist6: false,
          fireFightingSystemChecklist7: false,
          fireFightingSystemChecklist8: false,
          fireFightingSystemChecklist9: false,
          fireFightingSystemChecklist10: false,
          fireFightingSystemChecklist11: false,
          fireFightingSystemChecklist12: false,
          fireFightingSystemChecklist13: false,
          fireFightingSystemComments1: '',
          fireFightingSystemComments2: '',
          fireFightingSystemComments3: '',
          fireFightingSystemComments4: '',
          fireFightingSystemComments5: '',
          fireFightingSystemComments6: '',
          fireFightingSystemComments7: '',
          fireFightingSystemComments8: '',
          fireFightingSystemComments9: '',
          fireFightingSystemComments10: '',
          fireFightingSystemComments11: '',
          fireFightingSystemComments12: '',
          fireFightingSystemComments13: '',
          hvacChecklist1: false,
          hvacChecklist2: false,
          hvacChecklist3: false,
          hvacChecklist4: false,
          hvacChecklist5: false,
          hvacChecklist6: false,
          hvacChecklist7: false,
          hvacChecklist8: false,
          hvacChecklist9: false,
          hvacChecklist10: false,
          hvacChecklist11: false,
          hvacChecklist12: false,
          hvacChecklist13: false,
          hvacChecklist14: false,
          hvacChecklist15: false,
          hvacChecklist16: false,
          hvacChecklist17: false,
          hvacChecklist18: false,
          hvacChecklist19: false,
          hvacChecklist20: false,
          hvacChecklist21: false,
          hvacChecklist22: false,
          hvacChecklist23: false,
          hvacComments1: '',
          hvacComments2: '',
          hvacComments3: '',
          hvacComments4: '',
          hvacComments5: '',
          hvacComments6: '',
          hvacComments7: '',
          hvacComments8: '',
          hvacComments9: '',
          hvacComments10: '',
          hvacComments11: '',
          hvacComments12: '',
          hvacComments13: '',
          hvacComments14: '',
          hvacComments15: '',
          hvacComments16: '',
          hvacComments17: '',
          hvacComments18: '',
          hvacComments19: '',
          hvacComments20: '',
          hvacComments21: '',
          hvacComments22: '',
          hvacComments23: '',
          powerAndLightingChecklist1: false,
          powerAndLightingChecklist2: false,
          powerAndLightingChecklist3: false,
          powerAndLightingChecklist4: false,
          powerAndLightingChecklist5: false,
          powerAndLightingChecklist6: false,
          powerAndLightingChecklist7: false,
          powerAndLightingChecklist8: false,
          powerAndLightingChecklist9: false,
          powerAndLightingComments1: '',
          powerAndLightingComments2: '',
          powerAndLightingComments3: '',
          powerAndLightingComments4: '',
          powerAndLightingComments5: '',
          powerAndLightingComments6: '',
          powerAndLightingComments7: '',
          powerAndLightingComments8: '',
          powerAndLightingComments9: '',
          rddComments: '',
          rddInspectionDate: '',
          tarAcknowledgementDate: '',
        },
      },
    }),
    [currentForm11]
  );

  const methods = useForm<Form11SchemaType>({
    resolver: zodResolver(Form11Schema),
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
      toast.success(currentForm11 ? 'Update success!' : 'Create success!');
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
        </Box>
      </Stack>
    </Card>
  );

  const renderHandoverChecklist = (
    <Card>
      <CardHeader
        title="Ceiling Closure Inspection Checklist"
        subheader="Items in asterisk (*) are material specifications and will be inspected progressively."
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Civil
        </Typography>

        <Field.Checkbox
          name="fields.civilChecklist1"
          label="1. Ceiling Smoke detector location as per Civil Defense approved drawing"
        />
        <Field.Text name="fields.civilComments1" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist2"
          label="2. Void (above ceiling) smoke detectors with LED indicator in the location as per
                approved drawing"
        />
        <Field.Text name="fields.civilComments2" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist3"
          label="3. Coverage of Smoke detector is 81 sq.m"
        />
        <Field.Text name="fields.civilComments3" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist4"
          label="4. Smoke detectors provided in show windows, fitting rooms and based on ceiling
                profiles"
        />
        <Field.Text name="fields.civilComments4" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist5"
          label="5. End of resistor / capacitor provided at break glass and sounder circuit"
        />
        <Field.Text name="fields.civilComments5" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist6"
          label="6. The installed fire devices are the manufacturer same as the base build supplier /
                MODON approved*"
        />
        <Field.Text name="fields.civilComments6" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist7"
          label="7. Void (above ceiling) detector fixed directly to the soffit"
        />
        <Field.Text name="fields.civilComments7" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist8"
          label="8. Fire resistant cables,directly fixed to the soffit, utilizing fire rate coated
                copper P clips and fire rated glands*"
        />
        <Field.Text name="fields.civilComments8" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist9"
          label="9. Heat detectors installed in hot kitchen area"
        />
        <Field.Text name="fields.civilComments9" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist10"
          label="10. Fire resistant cables provided for the following*"
        />
        <Field.Text name="fields.civilComments10" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist11"
          label="11. Smoke detector and sounder circuit*"
        />
        <Field.Text name="fields.civilComments11" label="Comments" multiline rows={1} />

        <Field.Checkbox name="fields.civilChecklist12" label="12. Music system*" />
        <Field.Text name="fields.civilComments12" label="Comments" multiline rows={1} />

        <Field.Checkbox name="fields.civilChecklist13" label="13. Smoke Curtain*" />
        <Field.Text name="fields.civilComments13" label="Comments" multiline rows={1} />

        <Field.Checkbox name="fields.civilChecklist14" label="14. Hood fire suppression system*" />
        <Field.Text name="fields.civilComments14" label="Comments" multiline rows={1} />

        <Field.Checkbox name="fields.civilChecklist15" label="15. LPG gas panel*" />
        <Field.Text name="fields.civilComments15" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist16"
          label="16. Fire resistant zone control valve*"
        />
        <Field.Text name="fields.civilComments16" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist17"
          label="17. Fire signal cable from the anchor store FACP to the tenant IFU*"
        />
        <Field.Text name="fields.civilComments17" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.civilChecklist18"
          label="18. FAHU, FCU, A/C DB, Smoke extraction fan and etc*"
        />
        <Field.Text name="fields.civilComments18" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist1"
          label="19. Fire resistant white colour cable provided for emergency and exit light (Cable
                fixed directly to the soffit by utilizing fire coated P clips and Fire resistant
                glands)"
        />
        <Field.Text name="fields.fireFightingSystemComments1" label="Comments" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Fighting System
        </Typography>

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist2"
          label="1. Pipe sizes, sprinkler head locations are as per Civil Defence approved drawings"
        />
        <Field.Text
          name="fields.fireFightingSystemComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist3"
          label="2. Pipe material: GI ASTM A 53 Grade B, Sch. 40, UL*"
        />
        <Field.Text
          name="fields.fireFightingSystemComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist4"
          label="3. Sprinkler Head make: as per MEP specification*"
        />
        <Field.Text
          name="fields.fireFightingSystemComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist5"
          label="4. Below ceiling sprinkler head: Recessed pendant quick response, 68*C, 3mm red bulb"
        />
        <Field.Text
          name="fields.fireFightingSystemComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist6"
          label="5. Above ceiling sprinkler head: Recessed pendant quick response, 68*C, 3mm red bulb"
        />
        <Field.Text
          name="fields.fireFightingSystemComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist7"
          label="6. Coverage of sprinkler head 12 sq.m."
        />
        <Field.Text
          name="fields.fireFightingSystemComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist8"
          label="7. Sprinkler heads provided in show windows, fitting rooms and based on ceiling
                profiles"
        />
        <Field.Text
          name="fields.fireFightingSystemComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist9"
          label="8. Piping installation as per NFP13 (Return bends / no direct tapping from bottom of
                the pipe)"
        />
        <Field.Text
          name="fields.fireFightingSystemComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist10"
          label="9. Sprinkler heads are installed and pressured tested at 12 bar"
        />
        <Field.Text
          name="fields.fireFightingSystemComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist11"
          label="10. Piping and location of the fire hose cabinet as per approved drawing"
        />
        <Field.Text
          name="fields.fireFightingSystemComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist12"
          label="11. Zone control valve assembly installed (BF valve, check valve & flow switch)"
        />
        <Field.Text
          name="fields.fireFightingSystemComments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist13"
          label="12. Drain pipe and valve provided"
        />
        <Field.Text
          name="fields.fireFightingSystemComments13"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          hvac
        </Typography>

        <Field.Checkbox
          name="fields.hvacCheklist1"
          label="1. FCU supply and installation as per approved technical submission drawing"
        />
        <Field.Text name="fields.hvacComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist2"
          label="2. hvac duct installation (pre-insulated)"
        />
        <Field.Text name="fields.hvacComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist3"
          label="3. PID duct material, Phenolic, PID duct acceptable, PIR duct not acceptable*"
        />
        <Field.Text name="fields.hvacComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox name="fields.hvacCheklist4" label="4. Flexi duct length ≤ 1200 MM" />
        <Field.Text name="fields.hvacComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox name="fields.hvacCheklist5" label="5. FCU maintenance platform" />
        <Field.Text name="fields.hvacComments5" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist6"
          label="6. VCDs are installed at duct branches"
        />
        <Field.Text name="fields.hvacComments6" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist7"
          label="7. GI duct used for fresh and extract air duct"
        />
        <Field.Text name="fields.hvacComments7" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist8"
          label="8. Fire rated duct used for smoked extract air duct ( Anchor area ≥ 2800 sq.m.)"
        />
        <Field.Text name="fields.hvacComments8" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist9"
          label="9. Thermostat cable dropped / provided"
        />
        <Field.Text name="fields.hvacComments9" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist10"
          label="10. Duct installation thickness checked (Fibre glass: 40mm and Elastomeric : 25mm)*"
        />
        <Field.Text name="fields.hvacComments10" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist11"
          label="11. Chilled water pipe material: Black steel ASTM A 53 Grade B, Sch. 40*"
        />
        <Field.Text name="fields.hvacComments11" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist12"
          label="12. Chilled water piping work completion (valves and accessories pressure tested)"
        />
        <Field.Text name="fields.hvacComments12" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist13"
          label="13. Condensate piping is provided for chilled water"
        />
        <Field.Text name="fields.hvacComments13" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist14"
          label="14. Chilled water pipe insulation thickness elastomeric insulation 32 mm*"
        />
        <Field.Text name="fields.hvacComments14" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist15"
          label="15. Fresh air and extract duct work specifications"
        />
        <Field.Text name="fields.hvacComments15" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox name="fields.hvacCheklist16" label="15.1. Material 1.2mm thick SS duct*" />
        <Field.Text name="fields.hvacComments16" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox name="fields.hvacCheklist17" label="15.2. Flanged joints are used*" />
        <Field.Text name="fields.hvacComments17" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist18"
          label="15.3. Ceramic wall gasket between flange and fire sealant longitudinal joint*"
        />
        <Field.Text name="fields.hvacComments18" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist19"
          label="15.4. Rock wall insulation used-high density not less than 100kg/m3*"
        />
        <Field.Text name="fields.hvacComments19" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist20"
          label="15.5. Fresh air duct is used for GI material not less than 1mm thickness"
        />
        <Field.Text name="fields.hvacComments20" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist21"
          label="15.6. Rigid duct connected to the hood spigots (No flexible duct acceptable)*"
        />
        <Field.Text name="fields.hvacComments21" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist22"
          label="15.7. Kitchen hood supported with C channel frame ( not threaded rod)"
        />
        <Field.Text name="fields.hvacComments22" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist23"
          label="15.8. Kitchen extract and ecology unit"
        />
        <Field.Text name="fields.hvacComments23" label="Comments/Remarks" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Power and Lighting
        </Typography>

        <Field.Checkbox
          name="fields.powerAndLightingChecklist1"
          label="1. Plug in type ceiling roses are used, dropped at just above ceiling not fixed to
                soffit"
        />
        <Field.Text
          name="fields.powerAndLightingComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox name="fields.powerAndLightingChecklist2" label="2. LSF cable used*" />
        <Field.Text
          name="fields.powerAndLightingComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist3"
          label="3. IP 65 Power sockets in wet and below kitchen hood area*"
        />
        <Field.Text
          name="fields.powerAndLightingComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist4"
          label="4. Heat resistant cables used for light fixtures (105 degrees)"
        />
        <Field.Text
          name="fields.powerAndLightingComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist5"
          label="5. Pipe in pipe used for LPG pipe above ceiling"
        />
        <Field.Text
          name="fields.powerAndLightingComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist6"
          label="6. Hilti, Fischer Rawl plug make anchors used for support*"
        />
        <Field.Text
          name="fields.powerAndLightingComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist7"
          label="7. Access panel for the landlord services (FF valve & IFU), duct dumpers, water meter."
        />
        <Field.Text
          name="fields.powerAndLightingComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist8"
          label="8. Access panel for the fan coil units- 2 nos."
        />
        <Field.Text
          name="fields.powerAndLightingComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist9"
          label="9. Fire sealant around penetrations"
        />
        <Field.Text
          name="fields.powerAndLightingComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />
      </Stack>
    </Card>
  );

  const renderApprovalInspection = (
    <Card>
      <CardHeader title="Ceiling Closure Inspection Approval Status" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Comments
        </Typography>

        <Field.Text name="RDDComments" label="Comments/ Remarks" multiline rows={4} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Autocomplete
            name="AprovalStatus"
            label="Approval Status"
            autoHighlight
            options={['Approved', 'For Revision']}
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Inspected by RDD MEP Manager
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
          <Field.Text name="RDDName" label="RDD MEP Manager" disabled />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.rddInspectionDate" label="Inspection Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Acknowledged Report & Received by TAR / PM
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
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.tarAcknowledgementDate" label="Acknowledgement Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          {!currentForm11 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderLease}
        {renderHandoverChecklist}
        {renderApprovalInspection}
        {renderActions}
      </Stack>
    </Form>
  );
}
