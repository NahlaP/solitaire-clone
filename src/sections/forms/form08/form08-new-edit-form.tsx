// import {useGetForms} from "../../api/form";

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

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm08, Form08Schema, type Form08SchemaType } from 'src/types/forms/form08';
import { TAR_DESIGNATION, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';
import { useCategoryStore } from 'src/store/useCategories';
import { editData, saveData, setBaseData } from 'src/lib/api';
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import DisplayStatus from '../confirmation-modal/display-status';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm08?: IForm08;
  unitNo?: string;
};

export default function Form08NewEditForm({ currentForm08, unitNo }: Props) {
  const defaultValues = useMemo(() => (currentForm08 ? currentForm08 : undefined), [currentForm08]);
  const params = useSearchParams();

  const { categories } = useCategoryStore();
  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const permissions = FORMFLOW['16'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isSubmitted = currentForm08?.statusId === 1;
  const isApproved = currentForm08?.statusId === 2;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm08?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });
  const [signatureModal, setSignatureModal] = useState(false);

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

  const values = watch();

  const router = useRouter();

  const pathName = usePathname();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm08) {
          const data = await setBaseData(unitNo || '', 16);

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

  const saveAsDraft = async () => {
    const data = values;

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm08) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
        });

        response = serverResponse;
      }

      if (currentForm08) {
        const serverResponse = await editData(
          unitNo || '',
          16,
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

        if (!currentForm08) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm08) {
          router.refresh();
        }
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Error while saving the draft');
    }
  };

  const onSubmit = handleSubmit(
    async (data) => {
      try {
        let response = {
          success: false,
          message: '',
        };

        if (!currentForm08) {
          const serverResponse = await saveData(
            {
              ...data,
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

        if (currentForm08) {
          const serverResponse = await editData(
            unitNo || '',
            16,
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

          if (!currentForm08) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm08) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
        // toast.success(currentForm08 ? 'Edit Success!' : 'Create Success!');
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
      unitNo || '',
      16,
      {
        ...currentForm08,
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

  const renderLease = (
    <Card>
      <CardHeader title="Unit Details" subheader="Unit Information" sx={{ mb: 3 }} />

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
          <Field.Text disabled={!isEditable} name="tenantDetails.shop" label="Shop Name" />
          <Field.Text disabled={!isEditable} name="unitDetails.unitNumber" label="Unit Number" />

          <Field.Text disabled={!isEditable} name="unitDetails.floor" label="Location" />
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

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Civil
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist1"
          label="1. Columns"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist2"
          label="2. Demise Pier"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist3"
          label="3. Ceiling; Post-Tension markings"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist4"
          label="4. Flooring; SS Transition Strip At Demise Line"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist5"
          label="5. Expansion Joint Sealed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist6"
          label="6. Floor, Walls, Ceiling Penetrations Closed; Fire-Stop"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist7"
          label="7. Walls sealed to demising pier shopfront"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist8"
          label="8. Establish line of mall bulkhead ceiling frame with gypsum upstand along with
                shopfront demise line"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist9"
          label="9. Demise wall for cinema screens and branding"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist10"
          label="10. Service Lift"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist11"
          label="11. BOH Service Door and Ironmongery Installed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist12"
          label="12. Roof Plinth"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.civilChecklist13"
          label="13. Others:"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.civilComments13"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Life Safety
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist1"
          label="1. Fire Alarm IFU"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist2"
          label="2. Sprinkler Stub-out with Sealant"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist3"
          label="3. Single Layer Upright Sprinkler"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist4"
          label="4. Exit Light"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist5"
          label="5. Smoke Detectors"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist6"
          label="6. Manual Call Point"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist7"
          label="7. Fire Alarm Sounder"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist8"
          label="8. FHR Stub-out(Anchor Unit Only)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist9"
          label="9. Smoke Extract and Make-Up Air Duct (Anchor unit)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireSafetyChecklist10"
          label="10. Others:"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.fireSafetyComments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Mechanical
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.mechanicalCheklist1"
          label="1. CHW Stub-out (BTU Meter for Anchor Unit Only)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.mechanicalComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.mechanicalChecklist2"
          label="2. Condensate Drain Stubout with isulation"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.mechanicalComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.mechanicalChecklist3"
          label="3. Fresh Air and General Exhaust Duct with VCD and Fire Damper"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.mechanicalComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.mechanicalChecklist4"
          label="4. Kitchen Exhaust and Make-Up Air Duct"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.mechanicalComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.mechanicalChecklist5"
          label="5. LPG Stub-out"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.mechanicalComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.mechanicalChecklist6"
          label="6. Others:"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.mechanicalComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Electrical
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.electricalChecklist1"
          label="1. TP Isolator"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.electricalComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.electricalChecklist2"
          label="2. ONTC Box & Cabling(Fibre Optic)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.electricalComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.electricalChecklist3"
          label="3. Power & Control Cable Containment for ECU & FAHU(F&B Units)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.electricalComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.electricalChecklist4"
          label="4. Essential Power(Anchor Unit)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.electricalComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.electricalChecklist5"
          label="5. Others:"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.electricalComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Plumbing
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingChecklislt1"
          label="1. Water Supply Stub-out/ Grey Water Supple for Anchor"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingChecklist2"
          label="2. Kitchen Waste Pipe Stub-out"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingChecklist3"
          label="3. Water Pipe Stub-out"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingChecklist4"
          label="4. Soil Pipe Stub-out"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingComments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingChecklist5"
          label="5. Vent Pipe Stub-out"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingComments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingChecklist6"
          label="6. CDP Stub-out"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingComments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.plumbingChecklist7"
          label="6. Others:"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.plumbingComments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Miscellaneous/ Others
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.othersChecklist1"
          label="1. Hoarding in good condition"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.othersComments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.othersChecklist2"
          label="2. Hoarding Unit key handed over"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.othersComments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.othersChecklist3"
          label="3. Others:"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.othersComments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />
      </Stack>
    </Card>
  );

  // const renderConfirmation = (
  //   <Card>
  //     <CardHeader
  //       title="*Confirmation/ Approval of Unit Handover"
  //       subheader="TAR and Landlord Details"
  //       sx={{ mb: 3 }}
  //     />
  //

  //     <Stack spacing={3} sx={{ p: 3 }}>
  //       <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
  //         Tenant Assigned Representative
  //       </Typography>

  //       <Box
  //         columnGap={2}
  //         rowGap={3}
  //         display="grid"
  //         gridTemplateColumns={{
  //           xs: 'repeat(1, 1fr)',
  //           md: 'repeat(2, 1fr)',
  //         }}
  //       >
  //         <Field.Text disabled={!isEditable} name="TARName" value={TAR_VALUE} label="TAR" />
  //         <Field.Text disabled={!isEditable} name="fields.tarDesignation" value={TAR_DESIGNATION} label="Designation" />
  //         <Field.Autocomplete
  //           name="ConfirmationStatus"
  //           label="Confirmation Status"
  //           autoHighlight
  //           disabled
  //           value="Approved"
  //           options={['Approved', 'Not Approved']}
  //         />

  //         <Field.DatePicker name="fields.tarConfirmationDate" disabled={!isEditable} label="Confirmation Date" />
  //       </Box>

  //       <Divider sx={{ borderStyle: 'dashed' }} />

  //       <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
  //         Landlord
  //       </Typography>

  //       <Box
  //         columnGap={2}
  //         rowGap={3}
  //         display="grid"
  //         gridTemplateColumns={{
  //           xs: 'repeat(1, 1fr)',
  //           md: 'repeat(2, 1fr)',
  //         }}
  //       >
  //         <Field.Text disabled={!isEditable} name="LandlordName" label="Landlord Representative(RDD)" />
  //         <Field.Text disabled={!isEditable} name="fields.rddDesignation" label="Designation" />
  //         <Field.Autocomplete
  //           name="ConfirmationStatus"
  //           label="Confirmation Status"
  //           autoHighlight
  //           disabled
  //           value="Approved"
  //           options={['Approved', 'Not Approved']}
  //         />

  //         <Field.DatePicker disabled={!isEditable} name="fields.rddConfirmationDate" label="Confirmation Date" />
  //       </Box>

  //       <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
  //         *The confirming parties have inspected the above unit and confirm the unit is
  //         substantially complete for fit out works to commence in accordance with executed lease.
  //       </Typography>

  //       <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
  //         **The tenant and nominated designer/contractor undertake responsibility to conduct
  //         thorough site survey and verification of LODs against actual site provistions for
  //         accuracy.
  //       </Typography>
  //     </Stack>
  //   </Card>
  // );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm08?.signatures || []} />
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
        {isApprover && (currentForm08?.statusId === 1 || currentForm08?.statusId === 5) && (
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
              loading={isSubmitting}
              onClick={saveAsDraft}
            >
              Save as draft
            </LoadingButton>
            <LoadingButton
              type="button"
              variant="contained"
              size="large"
              loading={isSubmitting}
              disabled={!isEditable || isSubmitting}
              onClick={() => {
                setSignatureModal(true);
              }}
            >
              {!currentForm08 ? 'Submit' : 'Save changes'}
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
      {currentForm08 && <VersionList formNumber={16} unitId={unitNo ?? ''} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            message={currentForm08?.reviewerComments || ''}
            statusId={currentForm08?.statusId || 0}
            upload={
              currentForm08?.reviewerUploads && currentForm08.reviewerUploads.length > 0
                ? {
                    fileName: currentForm08.reviewerUploads[0].fileName,
                    downloadUrl: currentForm08.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm08?.statusId || 0}
            formNumber={16}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved
            nonPtlf
            categoryList={categories}
            description="UNIT HANDOVER CHECKLIST RECORD"
          />
          {renderHandoverChecklist}
          {/* TODO - Needs confirmation */}
          {/* {renderConfirmation} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={16}
        unitId={unitNo || ''}
        data={currentForm08}
      />
    </>
  );
}
