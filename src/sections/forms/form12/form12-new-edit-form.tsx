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
import { type IForm12, Form12Schema, type Form12SchemaType } from 'src/types/forms/form12';
import FormInformation from '../shared/FormInformation';
import { FORMFLOW } from 'src/types/forms/form-names';
import { useCategoryStore } from 'src/store/useCategories';
import { useAuthContext } from 'src/auth/hooks';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { editData, saveData, setBaseData } from 'src/lib/api';
import { watch } from 'fs';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import DisplayStatus from '../confirmation-modal/display-status';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm12?: IForm12;
  unitNo?: string;
};

export default function Form12NewEditForm({ currentForm12, unitNo }: Props) {
  const defaultValues = useMemo(() => currentForm12, [currentForm12]);
  const search = useSearchParams();

  const permissions = FORMFLOW['22'];
  const { categories } = useCategoryStore();
  const { user } = useAuthContext();
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isApproved = typeof currentForm12?.statusId === 'number' && currentForm12.statusId === 2;
  const isSubmitted = currentForm12?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm12?.statusId,
    isPreviousVersion: search.get('version') ? true : false,
  });
  const [signatureModal, setSignatureModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const methods = useForm<Form12SchemaType>({
    resolver: zodResolver(Form12Schema),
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
        if (!currentForm12) {
          const data = await setBaseData(unitNo || '', 22);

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

      if (!currentForm12) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
        });

        response = serverResponse;
      }

      if (currentForm12) {
        const serverResponse = await editData(
          unitNo || '',
          22,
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

        if (!currentForm12) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm12) {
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

        if (!currentForm12) {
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
        if (currentForm12) {
          const serverResponse = await editData(
            unitNo || '',
            22,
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

          if (!currentForm12) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm12) {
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
      22,
      {
        ...currentForm12,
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
          <Field.Text name="tenantDetails.shop" label="Shop Name" disabled />
          <Field.Text name="unitDetails.unitNumber" label="Unit Number" disabled />

          <Field.Text name="unitDetails.floor" label="Location" disabled />
          <Field.Autocomplete
            name="TenancyType"
            label="Tenancy Type"
            autoHighlight
            value="Line"
            disabled={!isEditable}
            options={['Line', 'F&B', 'Anchor']}
          />

          <Field.DatePicker name="Date" label="Date" disabled={!isEditable} />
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

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          REQUIREMENTS (To Attach with LL-PM/FM Approved Form 10)
        </Typography>

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Drainage Connection
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.drainageConnectionSubChecklist1"
          label="Drainage pipe network photos"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.drainageConnectionSubChecklist2"
          label="Gravity and flow test report for 24 hours with time stamped before & after photos"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.drainageConnectionSubChecklist3"
          label="Drainage & Water Undertaking letter on Tenant's letterhead"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Water Supply Connection
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.waterSupplyConnectionSubChecklist1"
          label="Pressure test report @ 10 Bar for 24 hours with time stamped before & after photos"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.waterSupplyConnectionSubChecklist2"
          label="Pressure gauge photos"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.waterSupplyConnectionSubChecklist3"
          label="Calibration Certificate for Pressure Gauge"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.waterSupplyConnectionSubChecklist4"
          label="Chlorination Lab test report / certificate"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Energising Tenant's DB
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.energisingTenantDBSubChecklist1"
          label="Megger/Cold test report"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.energisingTenantDBSubChecklist2"
          label="Insulation Resistance and Continuity Test Certificate"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Alarm Connection
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmConnectionSubChecklist1"
          label="Fire Alarm Continuity test"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireAlarmConnectionSubChecklist2"
          label="Programming, testing and commissioning certificate from service provider"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Fire Fighting - SPR Connection ZCV Valve Opening
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSubChecklist1"
          label="Pressure test report @ 12 Bar for 24 hours with time stamped before & photos"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.fireFightingSubChecklist2"
          label="Calibrations Certificate for Pressure Gauge"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Chilled Water Connection CHW Valve Opening
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.chilledWaterConnectionSubChecklist1"
          label="Pressure test report @ 14 Bar for 24 hours with time stamped before and after photos"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.chilledWaterConnectionSubChecklist2"
          label="Calibration Certificate for Pressure Gauge"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.chilledWaterConnectionSubChecklist3"
          label="Chilled Water Network Flushing Analysis Report by LL service provider"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          LPG
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.lpgSubChecklist1"
          label="CD Certificate / Mall NOC"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.lpgSubChecklist2"
          label="Pressure Test Certificate from 3rd party"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.lpgSubChecklist3"
          label="Copy of Tenant lpg supply agreement"
        />
      </Stack>
    </Card>
  );

  const renderRDDEndorsement = (
    <Card>
      <CardHeader title="Retail Design Delivery & Endorsement" sx={{ mb: 3 }} />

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
            disabled={!isEditable}
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker
            name="formFields.rddConfirmationDate"
            label="Confirmation Date"
            disabled={!isEditable}
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderLandLordTeamApproval = (
    <Card>
      <CardHeader title="Landlord  PM-FM Team Approval" sx={{ mb: 3 }} />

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
          <Field.Text name="formFields.landLordName" label="LL PM/FM Manager" disabled />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value={'Approved'}
            disabled={!isEditable}
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker
            name="formFields.landlordConfirmationDate"
            label="Confirmation Date"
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
        <SignatureCard signatures={currentForm12?.signatures || []} />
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
        {isApprover && (currentForm12?.statusId === 1 || currentForm12?.statusId === 5) && (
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
              {!currentForm12 ? 'Submit' : 'Save changes'}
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
      {currentForm12 && <VersionList unitId={unitNo ?? ''} formNumber={22} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            message={currentForm12?.reviewerComments || ''}
            statusId={currentForm12?.statusId || 0}
            upload={
              currentForm12?.reviewerUploads && currentForm12?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm12?.reviewerUploads[0].fileName,
                    downloadUrl: currentForm12?.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm12?.statusId || 0}
            formNumber={22}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved
            nonPtlf
            description="SERVICE CONNECTION/ENERGIZATION REQUEST"
            categoryList={categories}
          />
          {renderConnectionChecklist}
          {/* {renderRDDEndorsement}
        {renderLandLordTeamApproval} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={22}
        unitId={unitNo || ''}
        data={currentForm12}
      />
    </>
  );
}
