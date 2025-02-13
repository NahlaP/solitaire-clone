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
import { type IForm14, Form14Schema, type Form14SchemaType } from 'src/types/forms/form14';

type Props = {
  currentForm14?: IForm14;
  unitNo?: string;
};

export default function Form14NewEditForm({ currentForm14, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm14),
      ...{
        fields: currentForm14?.fields || {
          fireAlarmSystemChecklist1: false,
          fireAlarmSystemChecklist2: false,
          fireAlarmSystemChecklist3: false,
          fireAlarmSystemChecklist4: false,
          fireAlarmSystemChecklist5: false,
          fireAlarmSystemChecklist6: false,
          fireAlarmSystemChecklist7: false,
          fireAlarmSystemChecklist8: false,
          fireAlarmSystemChecklist9: false,
          fireAlarmSystemChecklist10: false,
          fireAlarmSystemChecklist11: false,
          fireAlarmSystemChecklist12: false,
          fireAlarmSystemChecklist13: false,
          fireAlarmSystemChecklist14: false,
          fireAlarmSystemChecklist15: false,
          fireAlarmSystemChecklist16: false,
          fireAlarmSystemChecklist17: false,
          fireAlarmSystemChecklist18: false,
          fireAlarmSystemChecklist19: false,
          fireAlarmSystemChecklist20: false,
          fireAlarmSystemChecklist21: false,
          fireAlarmSystemChecklist22: false,
          fireAlarmSystemComments1: '',
          fireAlarmSystemComments2: '',
          fireAlarmSystemComments3: '',
          fireAlarmSystemComments4: '',
          fireAlarmSystemComments5: '',
          fireAlarmSystemComments6: '',
          fireAlarmSystemComments7: '',
          fireAlarmSystemComments8: '',
          fireAlarmSystemComments9: '',
          fireAlarmSystemComments10: '',
          fireAlarmSystemComments11: '',
          fireAlarmSystemComments12: '',
          fireAlarmSystemComments13: '',
          fireAlarmSystemComments14: '',
          fireAlarmSystemComments15: '',
          fireAlarmSystemComments16: '',
          fireAlarmSystemComments17: '',
          fireAlarmSystemComments18: '',
          fireAlarmSystemComments19: '',
          fireAlarmSystemComments20: '',
          fireAlarmSystemComments21: '',
          fireAlarmSystemComments22: '',
          fireFightingSystemChecklist1: false,
          fireFightingSystemChecklist2: false,
          fireFightingSystemChecklist3: false,
          fireFightingSystemChecklist4: false,
          fireFightingSystemChecklist5: false,
          fireFightingSystemChecklist6: false,
          fireFightingSystemChecklist7: false,
          fireFightingSystemComments1: '',
          fireFightingSystemComments2: '',
          fireFightingSystemComments3: '',
          fireFightingSystemComments4: '',
          fireFightingSystemComments5: '',
          fireFightingSystemComments6: '',
          fireFightingSystemComments7: '',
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
          lpgChecklist1: false,
          lpgChecklist2: false,
          lpgChecklist3: false,
          lpgChecklist4: false,
          lpgComments1: '',
          lpgComments2: '',
          lpgComments3: '',
          lpgComments4: '',
          plumbingAndDrainageChecklist1: false,
          plumbingAndDrainageChecklist2: false,
          plumbingAndDrainageChecklist3: false,
          plumbingAndDrainageChecklist4: false,
          plumbingAndDrainageChecklist5: false,
          plumbingAndDrainageChecklist6: false,
          plumbingAndDrainageChecklist7: false,
          plumbingAndDrainageChecklist8: false,
          plumbingAndDrainageChecklist9: false,
          plumbingAndDrainageChecklist10: false,
          plumbingAndDrainageChecklist11: false,
          plumbingAndDrainageChecklist12: false,
          plumbingAndDrainageComments1: '',
          plumbingAndDrainageComments2: '',
          plumbingAndDrainageComments3: '',
          plumbingAndDrainageComments4: '',
          plumbingAndDrainageComments5: '',
          plumbingAndDrainageComments6: '',
          plumbingAndDrainageComments7: '',
          plumbingAndDrainageComments8: '',
          plumbingAndDrainageComments9: '',
          plumbingAndDrainageComments10: '',
          plumbingAndDrainageComments11: '',
          plumbingAndDrainageComments12: '',
          generalItemsChecklist1: false,
          generalItemsChecklist2: false,
          generalItemsComments1: '',
          generalItemsComments2: '',
          roofWorksChecklist1: false,
          roofWorksChecklist2: false,
          roofWorksChecklist3: false,
          roofWorksChecklist4: false,
          roofWorksChecklist5: false,
          roofWorksChecklist6: false,
          roofWorksChecklist7: false,
          roofWorksChecklist8: false,
          roofWorksChecklist9: false,
          roofWorksChecklist10: false,
          roofWorksChecklist11: false,
          roofWorksChecklist12: false,
          roofWorksChecklist13: false,
          roofWorksComments1: '',
          roofWorksComments2: '',
          roofWorksComments3: '',
          roofWorksComments4: '',
          roofWorksComments5: '',
          roofWorksComments6: '',
          roofWorksComments7: '',
          roofWorksComments8: '',
          roofWorksComments9: '',
          roofWorksComments10: '',
          roofWorksComments11: '',
          roofWorksComments12: '',
          roofWorksComments13: '',
          rddComments: '',
          rddInspectionDate: '',
          tarAcknowledgementDate: '',
        },
      },
    }),
    [currentForm14]
  );

  const methods = useForm<Form14SchemaType>({
    resolver: zodResolver(Form14Schema),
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
      toast.success(currentForm14 ? 'Update success!' : 'Create success!');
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
      <CardHeader title="MEP Inspection Checklist" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Alarm System
        </Typography>

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="1. Remote LED indicators are installed for the (above ceiling ) smoke detector."
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="2. Smoke detectors provided in show windows, fitting rooms and based on ceiling profiles"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="3. End of resistor / capacitor provided at break glass and sounder circuit"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="4. Heat Detectors installed in hot kitchen area"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="5. Fire Alarm interfaced, tested without fault and witnessed"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="5.1. Smoke detectors and sounder circuit"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox name="fields.fireAlarmSystemChecklist" label="5.2. PAVA Music System" />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox name="fields.fireAlarmSystemChecklist" label="5.3. Smoke Curtain" />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="5.4. Hood Fire Suppression System"
        />
        <Field.Text name="fields.FireAlarmComments" label="Comments" multiline rows={1} />

        <Field.Checkbox name="fields.fireAlarmSystemChecklist" label="5.5. LPG Gas Panel" />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox name="fields.fireAlarmSystemChecklist" label="5.6. Zone Control Valve" />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="5.7. Fire signal cable from anchor store FACP through tenant IFU"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="5.8. HVAC-2 / FAHU, FCU, AC/DB, Smoke Extract Fan, Ecology Unit, etc."
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="6. Fire alarm caused and effect tested without fault, witnessed by MEP Consultant / FM
                Consultant"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="7. Tenant Fire alarm panel is easily accesible"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="8. Maintenance contract provide for fire alarm system submitted"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="9. Maintenance contract provide for fire alarm system submitted"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="10. Exit Light & Emergency Light"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="10.1. Maintained type emergency luminaries"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="10.2. Exit light provided at BOH egress route"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="10.3. Single sided non-transparent maintained exit light at shop front"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Field.Checkbox
          name="fields.fireAlarmSystemChecklist"
          label="10.4. Sufficient emergency directional exit lights are provided as per unit condition"
        />
        <Field.Text name="fields.fireAlarmSystemComments" label="Comments" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Fighting System
        </Typography>

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist1"
          label="1. Sprinkler heads provided in show windows, fitting rooms and based on ceiling
                 profiles"
        />
        <Field.Text
          name="fields.fireFightingSystemComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist2"
          label=" 2. Fitting hose cabinet with landing valve installed as per 30 mtr radius ( with fire extinguisher)"
        />
        <Field.Text
          name="fields.fireFightingSystemComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist3"
          label="3. Fire extinguishers are installed as per drawing (C02 and dry powder)"
        />
        <Field.Text
          name="fields.fireFightingSystemComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist4"
          label="4. Fire blankets are provided as per requirements"
        />
        <Field.Text
          name="fields.fireFightingSystemComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist5"
          label="5. Sprinkler heads are fixed properly"
        />
        <Field.Text
          name="fields.fireFightingSystemComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist6"
          label="6. Sprinkler valve open"
        />
        <Field.Text
          name="fields.fireFightingSystemComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.fireFightingSystemChecklist7"
          label="7. Civil Defense Completion certificate for fit-out"
        />
        <Field.Text
          name="fields.fireFightingSystemComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          HVAC/ Louvers
        </Typography>

        <Field.Checkbox name="fields.hvacCheklist1" label="1. All diffusers are fixed" />
        <Field.Text name="fields.hvacComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist2"
          label="2. Thermostat fixed and FCU commisioned"
        />
        <Field.Text name="fields.hvacComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist3"
          label="3. FAHU installed, commisioned, tested and balanced"
        />
        <Field.Text name="fields.hvacComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist4"
          label="4. Smoke extract fan installed and commisioned (anchor area≥ 2800 sq. m.)"
        />
        <Field.Text name="fields.hvacComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist5"
          label="5. External/cladding works completed for ducting and chilled water pipe"
        />
        <Field.Text name="fields.hvacComments5" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist6"
          label="6. Roof (riser) penetration closed as per mall requirement."
        />
        <Field.Text name="fields.hvacComments6" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist7"
          label="7. FAHU condensate drain piping provided at roof level"
        />
        <Field.Text name="fields.hvacComments7" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist8"
          label="8. Chilled water flushing certificate submitted and valve opened"
        />
        <Field.Text name="fields.hvacComments8" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist9"
          label="9. Kitchen hood commisioned (UV lights activation and/or water wash)"
        />
        <Field.Text name="fields.hvacComments9" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist10"
          label="10. Kitchen ventilation balancing is completed, report submitted"
        />
        <Field.Text name="fields.hvacComments10" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.hvacCheklist11"
          label="11. Maintenance contract provided for kitchen hood fire suppression system"
        />
        <Field.Text name="fields.hvacComments11" label="Comments/Remarks" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Power and Lighting
        </Typography>

        <Field.Checkbox
          name="fields.powerAndLightingChecklist1"
          label="1. Meggar test is completed and certificate submitted"
        />
        <Field.Text
          name="fields.powerAndLightingComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist2"
          label="2. Floor boxes provided as per SOLITAIRE standard"
        />
        <Field.Text
          name="fields.powerAndLightingComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist3"
          label="3. All light fittings and socket are fixed/completed"
        />
        <Field.Text
          name="fields.powerAndLightingComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist4"
          label="4. Unit is inspected and approved by local electricity / water authority approved certificate submitted"
        />
        <Field.Text
          name="fields.powerAndLightingComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist5"
          label="5. IP 65 power sockets used in wet area"
        />
        <Field.Text
          name="fields.powerAndLightingComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist6"
          label="6. Power cable should not expose to view and provided with GI flexible conduit"
        />
        <Field.Text
          name="fields.powerAndLightingComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist7"
          label="7. DEWA inspection approval certificates"
        />
        <Field.Text
          name="fields.powerAndLightingComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist8"
          label="8. Live test certificate and maintenance contract submittal"
        />
        <Field.Text
          name="fields.powerAndLightingComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.powerAndLightingChecklist9"
          label="9. Light fixtures transformer used as per approved MEP Specifications"
        />
        <Field.Text
          name="fields.powerAndLightingComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          LPG
        </Typography>

        <Field.Checkbox
          name="fields.lpgChecklist1"
          label="1. Pipe in pipe used for LPG pipe above ceiling"
        />
        <Field.Text name="fields.lpgComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.lpgChecklist2"
          label="2. Third party inspection certificate submitted"
        />
        <Field.Text name="fields.lpgComments" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.lpgChecklist"
          label="3. Civil Defense approved certificate submitted"
        />
        <Field.Text name="fields.lpgComments" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.lpgChecklist"
          label="4. Copy of contract agreement (gas supply)"
        />
        <Field.Text name="fields.lpgComments" label="Comments/Remarks" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Plumbing and Drainage
        </Typography>

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist1"
          label="1. Access plate provided for base build floor clean out and manhole(s)"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist2"
          label="2. PRV and DCV are provided in line with water meter"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist3"
          label="3. Access panel for base build's vertical drainage pipe"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist4"
          label="4. Access panel provided for water meter"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist5"
          label="5. Access panel provide for BMS junction box"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist6"
          label="6. Chlorination certificate submitted"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist7"
          label="7. Automatic dozing under sinc type grease trap provided"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist8"
          label="8. Epoxy grout provided in kitchen tiles"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist9"
          label="9. Properly sealed around SS chanel / gratings"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist10"
          label="10. External area trap installed"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist11"
          label="11. Water proofing tank test"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.plumbingAndDrainageChecklist12"
          label="12. Drain pipe gravity test"
        />
        <Field.Text
          name="fields.plumbingAndDrainageComments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          General Items
        </Typography>

        <Field.Checkbox
          name="fields.generalItemsChecklist1"
          label="1. Access panel for Landlord services (FF valve, IFU, water meter, ventilation dampers)"
        />
        <Field.Text
          name="fields.generalItemsComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          name="fields.generalItemsChecklist2"
          label="2. Access platforn and panel for the fan coil units / AHU / Ecology unit"
        />
        <Field.Text
          name="fields.generalItemsComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Roof Works
        </Typography>

        <Field.Checkbox
          name="fields.roofWorksChecklist1"
          label="1. Plinth locations as per consultant (WSP) and approved drawings"
        />
        <Field.Text name="fields.roofWorksComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist2"
          label="2. Plinth constructed as per consultant (WSP) Details i.e: floating plinth"
        />
        <Field.Text name="fields.roofWorksComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist3"
          label="3. Plinth not over-lapping or covering RWP and earth rods."
        />
        <Field.Text name="fields.roofWorksComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist4"
          label="4. Load calculations for plinth and HVAC equipment submitted by DM registered
                consultant in line with slab load provided by consultant."
        />
        <Field.Text name="fields.roofWorksComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist5"
          label="5. Vibrator pad installed on base for HVAC equipments."
        />
        <Field.Text name="fields.roofWorksComments5" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist6"
          label="6. Adequate support installed below ducts"
        />
        <Field.Text name="fields.roofWorksComments6" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist7"
          label="7. Dog-house / shafts openings properly sealed and air tight."
        />
        <Field.Text name="fields.roofWorksComments7" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist8"
          label="8. Bird net installed on equipments and at fan ends"
        />
        <Field.Text name="fields.roofWorksComments8" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist9"
          label="9. IP 66 sockets and metal conduits installed"
        />
        <Field.Text name="fields.roofWorksComments9" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox name="fields.roofWorksChecklist10" label="10. No open or lose cables." />
        <Field.Text name="fields.roofWorksComments10" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist11"
          label="11. Insulations and cladding completed on pipes"
        />
        <Field.Text name="fields.roofWorksComments11" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist12"
          label="12. Paint touch-up done on Dog-house"
        />
        <Field.Text name="fields.roofWorksComments12" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox
          name="fields.roofWorksChecklist13"
          label="13. House-keeping completed and no material on Roof by Tenant contractors"
        />
        <Field.Text name="fields.roofWorksComments13" label="Comments/Remarks" multiline rows={1} />
      </Stack>
    </Card>
  );

  const renderApprovalInspection = (
    <Card>
      <CardHeader title=" MEP Inspection Approval Status" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Comments
        </Typography>

        <Field.Text name="rddComments" label="Comments/ Remarks" multiline rows={4} />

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
            name="ApprovalStatus"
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
          {!currentForm14 ? 'Submit' : 'Save changes'}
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
