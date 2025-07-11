import { useEffect, useMemo, useState } from 'react';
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
import { useRouter, usePathname, useSearchParams } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm11, Form11Schema, type Form11SchemaType } from 'src/types/forms/form11';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';
import { FORMFLOW } from 'src/types/forms/form-names';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import DisplayStatus from '../confirmation-modal/display-status';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm11?: IForm11;
  unitNo?: string;
};

export default function Form11NewEditForm({ currentForm11, unitNo }: Props) {
  const loadingSave = useBoolean();
  const params = useSearchParams();
  const defaultValues = useMemo(() => currentForm11, [currentForm11]);

  const permissions = FORMFLOW['21'];
  const { categories } = useCategoryStore();
  const { user } = useAuthContext();
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isApproved = typeof currentForm11?.statusId === 'number' && currentForm11.statusId === 2;
  const isSubmitted = currentForm11?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm11?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm<Form11SchemaType>({
    resolver: zodResolver(Form11Schema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm11) {
          const data = await setBaseData(unitNo || '', 21);

          const findCategory = categories.find((category) => category.id === data.categoryId);
          const findSubCategory = categories.find((category) => category.id === data.subcategoryId);

          reset({
            ...data,
            categoryName: findCategory?.name || '',
            subcategoryName: findSubCategory?.name || '',
          });
        }
      };

      fetchData();
    }
  }, [categories]);

  const router = useRouter();

  const pathName = usePathname();

  const saveAsDraft = async () => {
    const data = values;

    setLoading(true);

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm11) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
        });

        response = serverResponse;
      }

      if (currentForm11) {
        const serverResponse = await editData(
          unitNo || '',
          21,
          {
            ...data,
            statusId: 0,
          },
          user?.PK || ''
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        if (!currentForm11) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm11) {
          router.refresh();
        }
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Error while saving the draft');
    }

    setLoading(false);
  };

  const onSubmit = handleSubmit(
    async (data) => {
      try {
        let response = {
          success: false,
          message: '',
        };

        if (!currentForm11) {
          const serverResponse = await saveData(
            {
              ...data,
              createdBy: user?.PK || '',
              createdByName: `${user?.firstName} ${user?.lastName}`,
              statusId: 1,
            },
            [],
            [],
            [
              {
                id: uuidv4(),
                name: `${user?.firstName} ${user?.lastName}`,
                field: `Submitter (${user?.role})`,
                userId: user?.PK || '',
                dateSigned: new Date().toISOString(),
              },
            ]
          );

          response = serverResponse;
        }
        if (currentForm11) {
          const serverResponse = await editData(
            unitNo || '',
            21,
            {
              ...data,
              statusId: 1,
            },
            user?.PK || '',
            [],
            [],
            [
              {
                id: uuidv4(),
                name: `${user?.firstName} ${user?.lastName}`,
                field: `Submitter (${user?.role})`,
                userId: user?.PK || '',
                dateSigned: new Date().toISOString(),
              },
            ]
          );
          response = serverResponse;
        }
        if (response.success) {
          toast.success('Form submitted successfully');

          if (!currentForm11) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm11) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        console.log(error);
        toast.error('Error while submitting the form');
      }
    },
    (err) => {
      console.log(err);
      toast.error('Missing required fields');
    }
  );

  const cancelSubmission = async () => {
    setLoading(true);
    const response = await editData(
      unitNo || '' || '',
      21,
      {
        ...currentForm11,
        statusId: 0,
        signatures: [],
      },
      user?.PK || ''
    );

    if (response.success) {
      toast.success('Submission cancelled');
      router.refresh();
    } else {
      toast.error(response.message);
    }

    setLoading(false);
  };

  const renderChecklist = (
    <Card>
      <CardHeader title="CHECKLIST" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          General
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.generalChecklist1"
          label="1. Access platform for the land lord services (FF supervisory valve, IFU, CHW.Stub-out, Ceiling void detectors, Fire dampers, Power Isolator, ONTC, etc), FCU/AHU filter & Valve pacakge, Power Isolators, Fire dampers, Water heater, Ecology unit, FAHU, VAVs, Control Panels, etc."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.generalComments1"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.generalChecklist2"
          label="2. Identification tags provided for all systems / services with flow direction (If applicable)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.generalComments2"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.generalChecklist3"
          label="3. Tenant MEP design consultant confirmation that all installation are in accordance to tenant design intent. "
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.generalComments3"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.generalChecklist4"
          label="4. Above ceiling condition, cleanliness, wall & slab gap sealed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.generalComments4"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.generalChecklist5"
          label="5. Ceiling grids installed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.generalComments5"
          label="Comments"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Power, Lighting & Emergency Lighting
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist1"
          label="1. Existing emergency lights not damaged or altered"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist2"
          label="2. Containment from Base Build Isolator to Tenant SMDB/DB i.e cable try/trunking, EMT conduits"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist3"
          label="3. Cable termination from mall Isolator to Tenant SMDB/DB"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist4"
          label="4. Containment & cabling to power points, lighting, EM light - EMT conduits with flexible mettalic conduits (if applicable)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist5"
          label="5. Isolator provided for FCU/AHU/FAHU/Equipment"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist6"
          label="6. Plug in type ceiling roses are used, dropped at just above ceiling (not fixed to soffit) for lighting"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist7"
          label="7. Provision of isolator for signage (with timer)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist8"
          label="8. LSF cables/wires used for power cabling"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist9"
          label="9. FP cables/wires used for emergency lighting cabling"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist10"
          label="10. Heat resistant cables used for light fixtures (105 degrees)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist11"
          label="11. Approved make of Transformers Used and mounted on Inverted cable tray for proper ventilation"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist12"
          label="12. LED strip light transformers located at accessible location"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist13"
          label="13. Monitoring panel for emergency lighting system used. Location as per approved Civil Defence drawings."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments13"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist14"
          label="14. EM/EX Light Fixtures with 3 Hrs Battery Pack"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments14"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist15"
          label="15. EM/EX Light Fixtures location as per approved Civil defence drawings."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments15"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Alarm
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist1"
          label="1. Existing mall smoke detectors not damaged or altered"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist2"
          label="2. FP cable drop down for remote LED indicator for mall void detectors"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist3"
          label="3. Smoke Detectors below ceiling - Qty/Location/Installation as per Civil Defense approved drawing"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist4"
          label="4. BGU/Flasher/ Hooter - Acceptable Location/Installation - Entrance & Exits"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist5"
          label="5. FACP location shall be near to the Exit / Entrance"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist6"
          label="6. Smoke detectors provided in show windows, fitting rooms and based on ceiling profiles"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist7"
          label="7. Heat detectors installed in hot kitchen area, Steam and sauna areas"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist8"
          label="8. Interface with Ceiling mounted Smoke/Heat Detectors, Manual Call Point, Sounder, FCUs, Firefighting Supervisory Valve, IFUs (Interface unit), FAHU & Ecology unit, Fire suppression, Access control system, LPG panel, Smoke curtains, Roller shutter, Mall FACP, etc."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist9"
          label="9. All cooking appliances below the kitchen hood that requires power point provisions such as salamander, and all other cooking appliance - Interface"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist10"
          label="10. Music system interface with mall IFUs - control module"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist11"
          label="11. Fire resistant cables & EMT conduits installed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist12"
          label="12. Verify wire sizes: 1.5mm for Fire alarm detectors looping. 2.5mm for Speakers. 2.5mm for Emergency lighting (Fire rated White color)."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmChecklist13"
          label="13. Existing ceiling void detector covers removed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmComments13"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          CCTV, BGM, Telephone, Data & WIFI
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.communicationsChecklist1"
          label="1. Junction Box secured and properly wired"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.communicationsComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.communicationsChecklist2"
          label="2. Telephone Points - Proper Containment Provided"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.communicationsComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.communicationsChecklist3"
          label="3. Telephone Points - Proper Cabling Provided"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.communicationsComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.communicationsChecklist4"
          label="4. Location of CCTV, Speakers, Telephone, DATA & WiFi points provided as per approved drawings"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.communicationsComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.communicationsChecklist5"
          label="5. CCTVs should not be focus on Change rooms"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.communicationsComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.communicationsChecklist6"
          label="6. Speakers at BOH areas are provided and BGM system is compatible with Building Voice and Evacution system."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.communicationsComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Fighting
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSystemChecklist1"
          label="1. Pipe sizes, sprinkler head locations are as per Civil Defence approved drawing."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireFightingSystemComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSystemChecklist2"
          label="2. Sprinkler heads  provided in show windows, fittings rooms and based on ceiling profiles"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireFightingSystemComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSystemChecklist3"
          label="3. Sprinkler heads are installed and pressure tested at 12 bar"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireFightingSystemComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSystemChecklist4"
          label="4. Piping   and   location of the   fire hose cabinet as per CD approved drawing."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireFightingSystemComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSystemChecklist5"
          label="5. Drain pipe and valve provided"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireFightingSystemComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          HVAC
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist1"
          label="1. FCU supply and installation as per approved technical submission drawing."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist2"
          label="2. Vibration Isolator springs, Lock nuts provided for FCU/FAHU/AHU & Ecology unit supports."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist3"
          label="3. Flexi duct length < 1200 MM"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist4"
          label="4. VCDs are installed at duct branches"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist5"
          label="5. Fire  rated duct used for smoke extract duct and provided as per CD approved layout"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist6"
          label="6. Thermostat cable dropped / provided"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist7"
          label="7. Duct insulation thickness checked (Fibre glass : 40 mm and Elastomeric : 25 mm)*"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist8"
          label="8. Chilled  water piping work completion (valves and accessories pressure tested)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist9"
          label="9. Chilled water piping pressure tested at 14 bar, flushing and chemical dosing completed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist10"
          label="10. Condensate piping is provided for chilled water, tap with building CDP line/stubout"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist11"
          label="11. SS duct provided for Kitchen extract duct"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist12"
          label="12. Rigid duct connected to the hood spigots (No flexible duct acceptable)* with vibration pads/vibration isolation"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist13"
          label="13. Kitchen hood supported  with  C channel frame  ( not threaded rod)* with vibration pads/ vibration isolation"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments13"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist14"
          label="14. KMAU and Ecology unit model & location followed as per approved submittals"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments14"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Water Supply
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.waterSupplyChecklist1"
          label="1. Water supply piping provided as per approved drawings. No PEX pipe drops allowed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.waterSupplyComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.waterSupplyChecklist2"
          label="2. Water hammer arrestor provided "
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.waterSupplyComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.waterSupplyChecklist3"
          label="3. Isolation valves provided at Water heaters, Filters, RO system, etc."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.waterSupplyComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.waterSupplyChecklist4"
          label="4. Water piping pressure tested at 12 bar, flushing and chlorination completed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.waterSupplyComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Testing Certificates
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.testingCertificatesChecklist1"
          label="1. Test report for fire fighting pressure testing"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.testingCertificatesComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.testingCertificatesChecklist2"
          label="2. Test report for CHW pressure testing"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.testingCertificatesComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.testingCertificatesChecklist3"
          label="3. Test report for CHW pressure testing"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.testingCertificatesComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.testingCertificatesChecklist4"
          label="4. Certificates for anti-theft system from Authority"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.testingCertificatesComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.testingCertificatesChecklist5"
          label="5. Certificate for 3rd water chlorination report"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.testingCertificatesComments5"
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

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Comments
        </Typography>

        <Field.Text
          disabled={!isEditable}
          name="RDDComments"
          label="Comments/ Remarks"
          multiline
          rows={4}
        />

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
          <Field.Text
            disabled={!isEditable}
            name="RDDName"
            value={RDD_VALUE}
            label="RDD MEP Manager"
          />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            disabled
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="formFields.rddInspectionDate" label="Inspection Date" disabled />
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
          <Field.Text disabled={!isEditable} name="TARName" value={TAR_VALUE} label="TAR" />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            disabled
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker
            name="formFields.tarAcknowledgementDate"
            label="Acknowledgement Date"
            disabled
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm11?.signatures || []} />
        <Signature
          noChild
          isOpen={signatureModal}
          formMode
          onOpenChange={setSignatureModal}
          submitAction={() => {
            onSubmit();
          }}
        />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" alignItems="flex-end" justifyContent="end" flexWrap="wrap">
        {isApprover && (currentForm11?.statusId === 1 || currentForm11?.statusId === 5) && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="contained"
            type="button"
            onClick={() => {
              setReviewModalOpen(true);
            }}
          >
            Approve
          </LoadingButton>
        )}
        {isSubmitted && isEditor && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="contained"
            type="button"
            loading={loading}
            onClick={cancelSubmission}
          >
            Cancel Submission
          </LoadingButton>
        )}
        {!isSubmitted && isEditor && !isApproved && (
          <>
            <LoadingButton
              color="inherit"
              size="large"
              variant="contained"
              type="button"
              loading={isSubmitting || loading}
              onClick={saveAsDraft}
              disabled={!isEditable || isSubmitting}
            >
              Save as draft
            </LoadingButton>
            <LoadingButton
              type="button"
              variant="contained"
              size="large"
              loading={isSubmitting || loading}
              disabled={!isEditable || isSubmitting}
              onClick={() => {
                setSignatureModal(true);
              }}
            >
              {!currentForm11 ? 'Submit' : 'Save changes'}
            </LoadingButton>
          </>
        )}
        {isApproved && (
          <LoadingButton
            size="large"
            variant="contained"
            color="primary"
            onClick={() => router.push(`${pathName}/extract`)}
          >
            Extract
          </LoadingButton>
        )}
      </Stack>
    </Box>
  );

  return (
    <>
      {currentForm11 && <VersionList formNumber={21} unitId={unitNo ?? ''} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            statusId={currentForm11?.statusId || 0}
            message={currentForm11?.reviewerComments || ''}
            upload={
              currentForm11?.reviewerUploads && currentForm11?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm11?.reviewerUploads[0].fileName,
                    downloadUrl: currentForm11?.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm11?.statusId || 0}
            formNumber={11}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved
            nonPtlf
            description="MEP 1ST FIX CEILING CLOSURE INSPECTION REPORT"
            categoryList={categories}
          />
          {renderChecklist}
          {/* {renderApprovalInspection} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={21}
        unitId={unitNo || ''}
        data={currentForm11}
      />
    </>
  );
}
