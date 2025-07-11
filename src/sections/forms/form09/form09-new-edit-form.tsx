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
import { type IForm09, Form09Schema, type Form09SchemaType } from 'src/types/forms/form09';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';
import { useAuthContext } from 'src/auth/hooks';
import { useCategoryStore } from 'src/store/useCategories';
import { FORMFLOW } from 'src/types/forms/form-names';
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
  currentForm09?: IForm09;
  unitNo?: string;
};

export default function Form09NewEditForm({ currentForm09, unitNo }: Props) {
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const { categories } = useCategoryStore();
  const isSubmitted = currentForm09?.statusId === 1;
  const isApproved = currentForm09?.statusId === 2;
  const permissions = FORMFLOW['15'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm09?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm<Form09SchemaType>({
    resolver: zodResolver(Form09Schema),
    defaultValues: currentForm09,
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
        if (!currentForm09) {
          const data = await setBaseData(unitNo || '', 15);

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

      if (!currentForm09) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
        });

        response = serverResponse;
      }

      if (currentForm09) {
        const serverResponse = await editData(
          unitNo || '',
          15,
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

        if (!currentForm09) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm09) {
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

        if (!currentForm09) {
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

        if (currentForm09) {
          const serverResponse = await editData(
            unitNo || '',
            15,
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

          if (!currentForm09) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm09) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
        // toast.success(currentForm09 ? 'Edit Success!' : 'Create Success!');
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
      15,
      {
        ...currentForm09,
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

  const renderPMRChecklist = (
    <Card>
      <CardHeader
        title="Pre-Mobilization Requirement Checklist"
        subheader="Site Mobilization NOC will be issued only upon completion of the following list of requirements"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist1"
          label="Design Approval"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist2"
          label="Undated Fit-out Security cheque SAR 25K (Line units) / SAR 35K (FB & Units with WD)
                SAR 50K (Anchor) issued by Main Contractor in the name of AL MARQAB INVESTMENT COMPANY"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist3"
          label="Contractor`s All Risks Insurance with 5M TPL and Workmen`s compensation Certificate Copy"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist4"
          label="Temporary Power and Water connection Fees (if applicable)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist5"
          label="Fit-out Work Method Statement and Risks Assessment - MSRA (full scope)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist6"
          label="HSE Safety Induction Certificate"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist7"
          label="Contractor`s HSE Plan"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist8"
          label="HSE Certified Personel`s Valid ID or Certificate"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist9"
          label="Program of Works"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist10"
          label="Landlord`s Work Permit Application (Fit-out Work Permit and Hot-work Permit)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist11"
          label="Municipality/Civil Defense Approved Drawings (Submission Reference No./Proof of
                Application)"
        />

        {/*<Field.Text
          name="formFields.rddRemarks"
          disabled={!isEditable}
          label="RDD Comments/Remarks"
          multiline
          rows={4}
        />*/}
      </Stack>
    </Card>
  );

  const renderTAR = (
    <Card>
      <CardHeader title="Submitted by" sx={{ mb: 3 }} />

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
          <Field.Text
            name="TARName"
            value={TAR_VALUE}
            label="Tenant Authorized Representative(TAR)"
            disabled={!isEditable}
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
            name="formFields.tarConfirmationDate"
            label="Confirmation Date"
            disabled={!isEditable}
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderRDD = (
    <Card>
      <CardHeader title="Received by" sx={{ mb: 3 }} />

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
          <Field.Text name="RDDName" value={RDD_VALUE} label="RDD Representative" disabled />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={!isEditable}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker
            name="formFields.rddConfirmationDate"
            label="Confirmation Date"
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
        <SignatureCard signatures={currentForm09?.signatures || []} />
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
        {isApprover && (currentForm09?.statusId === 1 || currentForm09?.statusId === 5) && (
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
              {!currentForm09 ? 'Submit' : 'Save changes'}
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
      {currentForm09 && <VersionList unitId={unitNo || ''} formNumber={15} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            statusId={currentForm09?.statusId || 0}
            message={currentForm09?.reviewerComments || ''}
            upload={
              currentForm09?.reviewerUploads && currentForm09?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm09?.reviewerUploads[0].fileName,
                    downloadUrl: currentForm09?.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm09?.statusId || 0}
            formNumber={15}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved
            nonPtlf
            description="UNIT HANDOVER CHECKLIST RECORD"
            categoryList={categories}
          />
          {renderPMRChecklist}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        unitId={unitNo || ''}
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={15}
        data={currentForm09}
      />
    </>
  );
}
