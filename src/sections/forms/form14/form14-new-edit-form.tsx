import { useEffect, useMemo, useState } from 'react';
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
import { useRouter, usePathname, useSearchParams } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm14, Form14Schema, type Form14SchemaType } from 'src/types/forms/form14';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';
import { FORMFLOW } from 'src/types/forms/form-names';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import DisplayStatus from '../confirmation-modal/display-status';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm14?: IForm14;
  unitNo?: string;
};

export default function Form14NewEditForm({ currentForm14, unitNo }: Props) {
  const defaultValues = useMemo(() => currentForm14, [currentForm14]);
  const params = useSearchParams();

  const permissions = FORMFLOW['23'];
  const { categories } = useCategoryStore();
  const { user } = useAuthContext();
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isApproved = typeof currentForm14?.statusId === 'number' && currentForm14.statusId === 2;
  const isSubmitted = currentForm14?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm14?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [signatureModal, setSignatureModal] = useState(false);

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

  const values = watch();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm14) {
          const data = await setBaseData(unitNo || '', 23);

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

      if (!currentForm14) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
        });

        response = serverResponse;
      }

      if (currentForm14) {
        const serverResponse = await editData(
          unitNo || '',
          23,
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

        if (!currentForm14) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm14) {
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

        if (!currentForm14) {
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
        if (currentForm14) {
          const serverResponse = await editData(
            unitNo || '',
            23,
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

          if (!currentForm14) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm14) {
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
      23,
      {
        ...currentForm14,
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

  const renderHandoverChecklist = (
    <Card>
      <CardHeader title="MEP Inspection Checklist" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Alarm System
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist1"
          label="1. Remote LED indicators are installed for the (above ceiling ) smoke detector."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments1"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist2"
          label="2. Smoke detectors provided in show windows, fitting rooms and based on ceiling profiles"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments2"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist3"
          label="3. End of resistor / capacitor provided at break glass and sounder circuit"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments3"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist4"
          label="4. Heat Detectors installed in hot kitchen area"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments4"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist5"
          label="5. Fire Alarm interfaced, tested without fault and witnessed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments5"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist6"
          label="5.1. Smoke detectors and sounder circuit"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments6"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist7"
          label="5.2. PAVA Music System"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments7"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist8"
          label="5.3. Smoke Curtain"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments8"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist9"
          label="5.4. Hood Fire Suppression System"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.FireAlarmComments9"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist10"
          label="5.5. LPG Gas Panel"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments10"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist11"
          label="5.6. Zone Control Valve"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments11"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist12"
          label="5.7. Fire signal cable from anchor store FACP through tenant IFU"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments12"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist13"
          label="5.8. HVAC-2 / FAHU, FCU, AC/DB, Smoke Extract Fan, Ecology Unit, etc."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments13"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist14"
          label="6. Fire alarm caused and effect tested without fault, witnessed by MEP Consultant / FM
                Consultant"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments14"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist15"
          label="7. Tenant Fire alarm panel is easily accesible"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments15"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist16"
          label="8. Maintenance contract provide for fire alarm system submitted"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments16"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist17"
          label="9. Maintenance contract provide for fire alarm system submitted"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments17"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist18"
          label="10. Exit Light & Emergency Light"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments18"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist19"
          label="10.1. Maintained type emergency luminaries"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments19"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist20"
          label="10.2. Exit light provided at BOH egress route"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments20"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist21"
          label="10.3. Single sided non-transparent maintained exit light at shop front"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments21"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmSystemChecklist22"
          label="10.4. Sufficient emergency directional exit lights are provided as per unit condition"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireAlarmSystemComments22"
          label="Comments"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Fighting System
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSystemChecklist1"
          label="1. Sprinkler heads provided in show windows, fitting rooms and based on ceiling
                 profiles"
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
          label=" 2. Fitting hose cabinet with landing valve installed as per 30 mtr radius ( with fire extinguisher)"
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
          label="3. Fire extinguishers are installed as per drawing (C02 and dry powder)"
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
          label="4. Fire blankets are provided as per requirements"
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
          label="5. Sprinkler heads are fixed properly"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireFightingSystemComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSystemChecklist6"
          label="6. Sprinkler valve open"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireFightingSystemComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSystemChecklist7"
          label="7. Civil Defense Completion certificate for fit-out"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireFightingSystemComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          HVAC/ Louvers
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.hvacChecklist1"
          label="1. All diffusers are fixed"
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
          label="2. Thermostat fixed and FCU commisioned"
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
          label="3. FAHU installed, commisioned, tested and balanced"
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
          label="4. Smoke extract fan installed and commisioned (anchor area≥ 2800 sq. m.)"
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
          label="5. External/cladding works completed for ducting and chilled water pipe"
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
          label="6. Roof (riser) penetration closed as per mall requirement."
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
          label="7. FAHU condensate drain piping provided at roof level"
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
          label="8. Chilled water flushing certificate submitted and valve opened"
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
          label="9. Kitchen hood commisioned (UV lights activation and/or water wash)"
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
          label="10. Kitchen ventilation balancing is completed, report submitted"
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
          label="11. Maintenance contract provided for kitchen hood fire suppression system"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.hvacComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Power and Lighting
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.powerAndLightingChecklist1"
          label="1. Meggar test is completed and certificate submitted"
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
          label="2. Floor boxes provided as per SOLITAIRE standard"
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
          label="3. All light fittings and socket are fixed/completed"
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
          label="4. Unit is inspected and approved by local electricity / water authority approved certificate submitted"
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
          label="5. IP 65 power sockets used in wet area"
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
          label="6. Power cable should not expose to view and provided with GI flexible conduit"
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
          label="7. DEWA inspection approval certificates"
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
          label="8. Live test certificate and maintenance contract submittal"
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
          label="9. Light fixtures transformer used as per approved MEP Specifications"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.powerAndLightingComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          LPG
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.lpgChecklist1"
          label="1. Pipe in pipe used for LPG pipe above ceiling"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.lpgComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.lpgChecklist2"
          label="2. Third party inspection certificate submitted"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.lpgComments"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.lpgChecklist3"
          label="3. Civil Defense approved certificate submitted"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.lpgComments"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.lpgChecklist4"
          label="4. Copy of contract agreement (gas supply)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.lpgComments"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Plumbing and Drainage
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist1"
          label="1. Access plate provided for base build floor clean out and manhole(s)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist2"
          label="2. PRV and DCV are provided in line with water meter"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist3"
          label="3. Access panel for base build's vertical drainage pipe"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist4"
          label="4. Access panel provided for water meter"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist5"
          label="5. Access panel provide for BMS junction box"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist6"
          label="6. Chlorination certificate submitted"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist7"
          label="7. Automatic dozing under sinc type grease trap provided"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist8"
          label="8. Epoxy grout provided in kitchen tiles"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist9"
          label="9. Properly sealed around SS chanel / gratings"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist10"
          label="10. External area trap installed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist11"
          label="11. Water proofing tank test"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageChecklist12"
          label="12. Drain pipe gravity test"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingAndDrainageComments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          General Items
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.generalItemsChecklist1"
          label="1. Access panel for Landlord services (FF valve, IFU, water meter, ventilation dampers)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.generalItemsComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.generalItemsChecklist2"
          label="2. Access platforn and panel for the fan coil units / AHU / Ecology unit"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.generalItemsComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Roof Works
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist1"
          label="1. Plinth locations as per consultant (WSP) and approved drawings"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist2"
          label="2. Plinth constructed as per consultant (WSP) Details i.e: floating plinth"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist3"
          label="3. Plinth not over-lapping or covering RWP and earth rods."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist4"
          label="4. Load calculations for plinth and HVAC equipment submitted by DM registered
                consultant in line with slab load provided by consultant."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist5"
          label="5. Vibrator pad installed on base for HVAC equipments."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist6"
          label="6. Adequate support installed below ducts"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist7"
          label="7. Dog-house / shafts openings properly sealed and air tight."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist8"
          label="8. Bird net installed on equipments and at fan ends"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist9"
          label="9. IP 66 sockets and metal conduits installed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist10"
          label="10. No open or lose cables."
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist11"
          label="11. Insulations and cladding completed on pipes"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist12"
          label="12. Paint touch-up done on Dog-house"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.roofWorksChecklist13"
          label="13. House-keeping completed and no material on Roof by Tenant contractors"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.roofWorksComments13"
          label="Comments/Remarks"
          multiline
          rows={1}
        />
      </Stack>
    </Card>
  );

  const renderApprovalInspection = (
    <Card>
      <CardHeader title=" MEP Inspection Approval Status" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Comments
        </Typography>

        <Field.Text
          disabled={!isEditable}
          name="rddComments"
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
            name="ApprovalStatus"
            label="Approval Status"
            autoHighlight
            disabled={!isEditable}
            value="Approved"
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
            disabled={!isEditable}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker
            name="formFields.rddInspectionDate"
            label="Inspection Date"
            disabled={!isEditable}
          />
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
            disabled={!isEditable}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker
            name="formFields.tarAcknowledgementDate"
            label="Acknowledgement Date"
            disabled={!isEditable}
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm14?.signatures || []} />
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
        {isApprover && (currentForm14?.statusId === 1 || currentForm14?.statusId === 5) && (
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
              {!currentForm14 ? 'Submit' : 'Save changes'}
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
      {currentForm14 && <VersionList formNumber={23} unitId={unitNo ?? ''} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            statusId={currentForm14?.statusId || 0}
            message={currentForm14?.reviewerComments || ''}
            upload={
              currentForm14?.reviewerUploads && currentForm14?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm14.reviewerUploads[0].fileName,
                    downloadUrl: currentForm14.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm14?.statusId || 0}
            formNumber={23}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved
            nonPtlf
            description="MEP INSPECTION REPORT"
            categoryList={categories}
          />
          {renderHandoverChecklist}
          {/* {renderApprovalInspection} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={23}
        unitId={unitNo || ''}
        data={currentForm14}
      />
    </>
  );
}
