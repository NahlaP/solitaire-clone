import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// mui
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';

import { useBoolean } from 'src/hooks/use-boolean';

// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm11, Form11Schema, type Form11SchemaType } from 'src/types/forms/form11';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm11?: IForm11;
  unitNo?: string;
  onClose?: VoidFunction;
};

export default function Form11NewEditForm({ currentForm11, unitNo, onClose }: Props) {
  const loadingSave = useBoolean();
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm11),
      ...{
        fields: currentForm11?.fields || {
          generalChecklist1: false,
          generalChecklist2: false,
          generalChecklist3: false,
          generalChecklist4: false,
          generalChecklist5: false,
          generalComments1: '',
          generalComments2: '',
          generalComments3: '',
          generalComments4: '',
          generalComments5: '',
          powerAndLightingChecklist1: false,
          powerAndLightingChecklist2: false,
          powerAndLightingChecklist3: false,
          powerAndLightingChecklist4: false,
          powerAndLightingChecklist5: false,
          powerAndLightingChecklist6: false,
          powerAndLightingChecklist7: false,
          powerAndLightingChecklist8: false,
          powerAndLightingChecklist9: false,
          powerAndLightingChecklist10: false,
          powerAndLightingChecklist11: false,
          powerAndLightingChecklist12: false,
          powerAndLightingChecklist13: false,
          powerAndLightingChecklist14: false,
          powerAndLightingChecklist15: false,
          powerAndLightingComments1: '',
          powerAndLightingComments2: '',
          powerAndLightingComments3: '',
          powerAndLightingComments4: '',
          powerAndLightingComments5: '',
          powerAndLightingComments6: '',
          powerAndLightingComments7: '',
          powerAndLightingComments8: '',
          powerAndLightingComments9: '',
          powerAndLightingComments10: '',
          powerAndLightingComments11: '',
          powerAndLightingComments12: '',
          powerAndLightingComments13: '',
          powerAndLightingComments14: '',
          powerAndLightingComments15: '',
          fireAlarmChecklist1: false,
          fireAlarmChecklist2: false,
          fireAlarmChecklist3: false,
          fireAlarmChecklist4: false,
          fireAlarmChecklist5: false,
          fireAlarmChecklist6: false,
          fireAlarmChecklist7: false,
          fireAlarmChecklist8: false,
          fireAlarmChecklist9: false,
          fireAlarmChecklist10: false,
          fireAlarmChecklist11: false,
          fireAlarmChecklist12: false,
          fireAlarmChecklist13: false,
          fireAlarmComments1: '',
          fireAlarmComments2: '',
          fireAlarmComments3: '',
          fireAlarmComments4: '',
          fireAlarmComments5: '',
          fireAlarmComments6: '',
          fireAlarmComments7: '',
          fireAlarmComments8: '',
          fireAlarmComments9: '',
          fireAlarmComments10: '',
          fireAlarmComments11: '',
          fireAlarmComments12: '',
          fireAlarmComments13: '',
          communicationsChecklist1: false,
          communicationsChecklist2: false,
          communicationsChecklist3: false,
          communicationsChecklist4: false,
          communicationsChecklist5: false,
          communicationsChecklist6: false,
          communicationsComments1: '',
          communicationsComments2: '',
          communicationsComments3: '',
          communicationsComments4: '',
          communicationsComments5: '',
          communicationsComments6: '',
          fireFightingChecklist1: false,
          fireFightingChecklist2: false,
          fireFightingChecklist3: false,
          fireFightingChecklist4: false,
          fireFightingChecklist5: false,
          fireFightingComments1: '',
          fireFightingComments2: '',
          fireFightingComments3: '',
          fireFightingComments4: '',
          fireFightingComments5: '',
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
          waterSupplyChecklist1: false,
          waterSupplyChecklist2: false,
          waterSupplyChecklist3: false,
          waterSupplyChecklist4: false,
          waterSupplyComments1: '',
          waterSupplyComments2: '',
          waterSupplyComments3: '',
          waterSupplyComments4: '',
          testingCertificatesChecklist1: false,
          testingCertificatesChecklist2: false,
          testingCertificatesChecklist3: false,
          testingCertificatesChecklist4: false,
          testingCertificatesChecklist5: false,
          testingCertificatesComments1: '',
          testingCertificatesComments2: '',
          testingCertificatesComments3: '',
          testingCertificatesComments4: '',
          testingCertificatesComments5: '',
          rddComments: '',
          tarAcknowledgementDate: '',
          rddInspectionDate: '',
          landLordApprovalDate: '',
        },
      },
    }),
    [currentForm11]
  );

  const isApproved = currentForm11?.recordStatus === "APPROVED";

  const methods = useForm<Form11SchemaType>({
    resolver: zodResolver(Form11Schema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const handleSaveAsDraft = handleSubmit(async (data) => {
    loadingSave.onTrue();

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      loadingSave.onFalse();
      router.push(paths.dashboard.invoice.root);
      console.info('DATA', JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
      loadingSave.onFalse();
    }
  });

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
      <CardHeader title="UNIT DETAILS" subheader="Unit Information" sx={{ mb: 3 }} />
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
        </Box>
      </Stack>
    </Card>
  );

  const renderChecklist = (
    <Card>
      <CardHeader title="CHECKLIST" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          General
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.generalChecklist1"
          label="1. Access platform for the land lord services (FF supervisory valve, IFU, CHW.Stub-out, Ceiling void detectors, Fire dampers, Power Isolator, ONTC, etc), FCU/AHU filter & Valve pacakge, Power Isolators, Fire dampers, Water heater, Ecology unit, FAHU, VAVs, Control Panels, etc."
        />
        <Field.Text disabled={isApproved} name="fields.generalComments1" label="Comments" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.generalChecklist2"
          label="2. Identification tags provided for all systems / services with flow direction (If applicable)"
        />
        <Field.Text disabled={isApproved} name="fields.generalComments2" label="Comments" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.generalChecklist3"
          label="3. Tenant MEP design consultant confirmation that all installation are in accordance to tenant design intent. "
        />
        <Field.Text disabled={isApproved} name="fields.generalComments3" label="Comments" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.generalChecklist4"
          label="4. Above ceiling condition, cleanliness, wall & slab gap sealed"
        />
        <Field.Text disabled={isApproved} name="fields.generalComments4" label="Comments" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.generalChecklist5" label="5. Ceiling grids installed" />
        <Field.Text disabled={isApproved} name="fields.generalComments5" label="Comments" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Power, Lighting & Emergency Lighting
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist1"
          label="1. Existing emergency lights not damaged or altered"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist2"
          label="2. Containment from Base Build Isolator to Tenant SMDB/DB i.e cable try/trunking, EMT conduits"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist3"
          label="3. Cable termination from mall Isolator to Tenant SMDB/DB"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist4"
          label="4. Containment & cabling to power points, lighting, EM light - EMT conduits with flexible mettalic conduits (if applicable)"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist5"
          label="5. Isolator provided for FCU/AHU/FAHU/Equipment"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist6"
          label="6. Plug in type ceiling roses are used, dropped at just above ceiling (not fixed to soffit) for lighting"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist7"
          label="7. Provision of isolator for signage (with timer)"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist8"
          label="8. LSF cables/wires used for power cabling"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist9"
          label="9. FP cables/wires used for emergency lighting cabling"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist10"
          label="10. Heat resistant cables used for light fixtures (105 degrees)"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist11"
          label="11. Approved make of Transformers Used and mounted on Inverted cable tray for proper ventilation"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist12"
          label="12. LED strip light transformers located at accessible location"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist13"
          label="13. Monitoring panel for emergency lighting system used. Location as per approved Civil Defence drawings."
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments13"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist14"
          label="14. EM/EX Light Fixtures with 3 Hrs Battery Pack"
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments14"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.powerAndLightingChecklist15"
          label="15. EM/EX Light Fixtures location as per approved Civil defence drawings."
        />
        <Field.Text disabled={isApproved}
          name="fields.powerAndLightingComments15"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Alarm
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist1"
          label="1. Existing mall smoke detectors not damaged or altered"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist2"
          label="2. FP cable drop down for remote LED indicator for mall void detectors"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist3"
          label="3. Smoke Detectors below ceiling - Qty/Location/Installation as per Civil Defense approved drawing"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist4"
          label="4. BGU/Flasher/ Hooter - Acceptable Location/Installation - Entrance & Exits"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist5"
          label="5. FACP location shall be near to the Exit / Entrance"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments5" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist6"
          label="6. Smoke detectors provided in show windows, fitting rooms and based on ceiling profiles"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments6" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist7"
          label="7. Heat detectors installed in hot kitchen area, Steam and sauna areas"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments7" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist8"
          label="8. Interface with Ceiling mounted Smoke/Heat Detectors, Manual Call Point, Sounder, FCUs, Firefighting Supervisory Valve, IFUs (Interface unit), FAHU & Ecology unit, Fire suppression, Access control system, LPG panel, Smoke curtains, Roller shutter, Mall FACP, etc."
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments8" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist9"
          label="9. All cooking appliances below the kitchen hood that requires power point provisions such as salamander, and all other cooking appliance - Interface"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments9" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist10"
          label="10. Music system interface with mall IFUs - control module"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments10" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist11"
          label="11. Fire resistant cables & EMT conduits installed"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments11" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist12"
          label="12. Verify wire sizes: 1.5mm for Fire alarm detectors looping. 2.5mm for Speakers. 2.5mm for Emergency lighting (Fire rated White color)."
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments12" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireAlarmChecklist13"
          label="13. Existing ceiling void detector covers removed"
        />
        <Field.Text disabled={isApproved} name="fields.fireAlarmComments13" label="Comments/Remarks" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          CCTV, BGM, Telephone, Data & WIFI
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.communicationsChecklist1"
          label="1. Junction Box secured and properly wired"
        />
        <Field.Text disabled={isApproved}
          name="fields.communicationsComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.communicationsChecklist2"
          label="2. Telephone Points - Proper Containment Provided"
        />
        <Field.Text disabled={isApproved}
          name="fields.communicationsComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.communicationsChecklist3"
          label="3. Telephone Points - Proper Cabling Provided"
        />
        <Field.Text disabled={isApproved}
          name="fields.communicationsComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.communicationsChecklist4"
          label="4. Location of CCTV, Speakers, Telephone, DATA & WiFi points provided as per approved drawings"
        />
        <Field.Text disabled={isApproved}
          name="fields.communicationsComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.communicationsChecklist5"
          label="5. CCTVs should not be focus on Change rooms"
        />
        <Field.Text disabled={isApproved}
          name="fields.communicationsComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.communicationsChecklist6"
          label="6. Speakers at BOH areas are provided and BGM system is compatible with Building Voice and Evacution system."
        />
        <Field.Text disabled={isApproved}
          name="fields.communicationsComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Fighting
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.fireFightingSystemChecklist1"
          label="1. Pipe sizes, sprinkler head locations are as per Civil Defence approved drawing."
        />
        <Field.Text disabled={isApproved}
          name="fields.fireFightingSystemComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireFightingSystemChecklist2"
          label="2. Sprinkler heads  provided in show windows, fittings rooms and based on ceiling profiles"
        />
        <Field.Text disabled={isApproved}
          name="fields.fireFightingSystemComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireFightingSystemChecklist3"
          label="3. Sprinkler heads are installed and pressure tested at 12 bar"
        />
        <Field.Text disabled={isApproved}
          name="fields.fireFightingSystemComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireFightingSystemChecklist4"
          label="4. Piping   and   location of the   fire hose cabinet as per CD approved drawing."
        />
        <Field.Text disabled={isApproved}
          name="fields.fireFightingSystemComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.fireFightingSystemChecklist5"
          label="5. Drain pipe and valve provided"
        />
        <Field.Text disabled={isApproved}
          name="fields.fireFightingSystemComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          HVAC
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist1"
          label="1. FCU supply and installation as per approved technical submission drawing."
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist2"
          label="2. Vibration Isolator springs, Lock nuts provided for FCU/FAHU/AHU & Ecology unit supports."
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.hvacChecklist3" label="3. Flexi duct length < 1200 MM" />
        <Field.Text disabled={isApproved} name="fields.hvacComments3" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist4"
          label="4. VCDs are installed at duct branches"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist5"
          label="5. Fire  rated duct used for smoke extract duct and provided as per CD approved layout"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments5" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist6"
          label="6. Thermostat cable dropped / provided"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments6" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist7"
          label="7. Duct insulation thickness checked (Fibre glass : 40 mm and Elastomeric : 25 mm)*"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments7" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist8"
          label="8. Chilled  water piping work completion (valves and accessories pressure tested)"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments8" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist9"
          label="9. Chilled water piping pressure tested at 14 bar, flushing and chemical dosing completed"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments9" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist10"
          label="10. Condensate piping is provided for chilled water, tap with building CDP line/stubout"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments10" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist11"
          label="11. SS duct provided for Kitchen extract duct"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments11" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist12"
          label="12. Rigid duct connected to the hood spigots (No flexible duct acceptable)* with vibration pads/vibration isolation"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments12" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist13"
          label="13. Kitchen hood supported  with  C channel frame  ( not threaded rod)* with vibration pads/ vibration isolation"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments13" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.hvacChecklist14"
          label="14. KMAU and Ecology unit model & location followed as per approved submittals"
        />
        <Field.Text disabled={isApproved} name="fields.hvacComments14" label="Comments/Remarks" multiline rows={1} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Water Supply
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.waterSupplyChecklist1"
          label="1. Water supply piping provided as per approved drawings. No PEX pipe drops allowed"
        />
        <Field.Text disabled={isApproved}
          name="fields.waterSupplyComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.waterSupplyChecklist2"
          label="2. Water hammer arrestor provided "
        />
        <Field.Text disabled={isApproved}
          name="fields.waterSupplyComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.waterSupplyChecklist3"
          label="3. Isolation valves provided at Water heaters, Filters, RO system, etc."
        />
        <Field.Text disabled={isApproved}
          name="fields.waterSupplyComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.waterSupplyChecklist4"
          label="4. Water piping pressure tested at 12 bar, flushing and chlorination completed"
        />
        <Field.Text disabled={isApproved}
          name="fields.waterSupplyComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Testing Certificates
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.testingCertificatesChecklist1"
          label="1. Test report for fire fighting pressure testing"
        />
        <Field.Text disabled={isApproved}
          name="fields.testingCertificatesComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.testingCertificatesChecklist2"
          label="2. Test report for CHW pressure testing"
        />
        <Field.Text disabled={isApproved}
          name="fields.testingCertificatesComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.testingCertificatesChecklist3"
          label="3. Test report for CHW pressure testing"
        />
        <Field.Text disabled={isApproved}
          name="fields.testingCertificatesComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.testingCertificatesChecklist4"
          label="4. Certificates for anti-theft system from Authority"
        />
        <Field.Text disabled={isApproved}
          name="fields.testingCertificatesComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.testingCertificatesChecklist5"
          label="5. Certificate for 3rd water chlorination report"
        />
        <Field.Text disabled={isApproved}
          name="fields.testingCertificatesComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />
      </Stack>
    </Card>
  );

  const renderApprovalInspection = (
    <Card>
      <CardHeader title="CEILING CLOSURE INSPECTION APPROVAL STATUS" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Comments
        </Typography>

        <Field.Text disabled={isApproved} name="RDDComments" label="Comments/ Remarks" multiline rows={4} />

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
          <Field.Text disabled={isApproved} name="RDDName" value={RDD_VALUE} label="RDD MEP Manager" />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            disabled
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.rddInspectionDate" label="Inspection Date" disabled />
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
          <Field.Text disabled={isApproved} name="TARName" value={TAR_VALUE} label="TAR"  />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            disabled
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.tarAcknowledgementDate" label="Acknowledgement Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        {/* <Button color="inherit" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <LoadingButton
          color="inherit"
          size="large"
          variant="outlined"
          loading={loadingSave.value && isSubmitting}
          onClick={handleSaveAsDraft}
        >
          Save as draft
        </LoadingButton> */}
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm11 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved={isApproved} description="MEP 1ST FIX CEILING CLOSURE INSPECTION REPORT" />
        {renderChecklist}
        {renderApprovalInspection}
        {renderActions}
      </Stack>
    </Form>
  );
}
