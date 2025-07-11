// types
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
// mui
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
// routes
import { useRouter, usePathname, useSearchParams } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm10, Form10Schema, type Form10SchemaType } from 'src/types/forms/form10';
import { Grid } from '@mui/material';
import Form10Status from './component/form10-status';
import FormInformation from '../shared/FormInformation';
import { useCategoryStore } from 'src/store/useCategories';
import { FORMFLOW } from 'src/types/forms/form-names';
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
  currentForm10?: IForm10;
  unitNo?: string;
};

export default function Form10NewEditForm({ currentForm10, unitNo }: Props) {
  const formId = 19;
  const params = useSearchParams();
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const permissions = FORMFLOW[formId.toString()];
  const { categories } = useCategoryStore();
  const { user } = useAuthContext();
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isApproved = typeof currentForm10?.statusId === 'number' && currentForm10.statusId === 2;
  const isSubmitted = currentForm10?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm10?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });
  const isApproverLocked =
    currentForm10?.statusId === 0 || currentForm10?.statusId === 3 || currentForm10?.statusId === 4;
  const [signatureModal, setSignatureModal] = useState(false);

  const defaultValues = useMemo(() => currentForm10, [currentForm10]);

  const methods = useForm<Form10SchemaType>({
    resolver: zodResolver(Form10Schema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  const router = useRouter();

  const pathName = usePathname();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm10) {
          const data = await setBaseData(unitNo || '', formId);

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

  const saveAsDraft = async (arg?: number) => {
    const data = values;

    setLoading(true);

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm10) {
        const serverResponse = await saveData({
          ...data,
          statusId: arg || 0,
        });

        response = serverResponse;
      }

      if (currentForm10) {
        const serverResponse = await editData(
          unitNo || '',
          formId,
          {
            ...data,
            statusId: arg || 0,
          },
          user?.PK || ''
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        if (!currentForm10) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm10) {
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

        if (!currentForm10) {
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
              // {
              //   id: uuidv4(),
              //   name: `${user?.firstName} ${user?.lastName}`,
              //   field: `Submitter (${user?.role})`,
              //   userId: user?.PK || '',
              //   dateSigned: new Date().toISOString(),
              // },
            ]
          );

          response = serverResponse;
        }
        if (currentForm10) {
          const serverResponse = await editData(
            unitNo || '',
            formId,
            {
              ...data,
              statusId: 1,
            },
            user?.PK || '',
            [],
            [],
            [
              // {
              //   id: uuidv4(),
              //   name: `${user?.firstName} ${user?.lastName}`,
              //   field: `Submitter (${user?.role})`,
              //   userId: user?.PK || '',
              //   dateSigned: new Date().toISOString(),
              // },
            ]
          );
          response = serverResponse;
        }
        if (response.success) {
          toast.success('Form submitted successfully');

          if (!currentForm10) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm10) {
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
      unitNo || '',
      formId,
      {
        ...currentForm10,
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

  const reviewAction = async (close?: boolean) => {
    setLoading(true);
    const response = await editData(
      unitNo || '',
      formId,
      {
        ...currentForm10,
        statusId: close ? 2 : 5,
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

  const renderInspectionChecklist = (
    <Card>
      <CardHeader
        title="Inspection Checklist"
        subheader="We give 48 hours notice that the following will be available for inspection"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Please note: Two(2) working days notice must be advised for any inspection request. A full
          set of CLEAN AND STAMPED APPROVED DRAWING must be available on site at all times
        </Typography>

        <Divider />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist1"
          label="Base floor waterproofing Dry areas with 2 coats bitumen paint application inspection"
        />
        <Form10Status
          name="checklist1"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist1status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist1
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist2"
          label="Base floor waterproofing Wet areas with 2 coats 4mm membrane application inspection for pond test"
        />
        <Form10Status
          name="checklist2"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist2status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist2
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist3"
          label="Drainage pipe inspection for gravity and flow test"
        />
        <Form10Status
          name="checklist3"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist3status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist3
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist4"
          label="Ceiling closure / MEP 1st Fix inspection"
        />
        <Form10Status
          name="checklist4"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist4status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist4
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist5"
          label="Sprinkler pipe pressure test inspection @ 12 bar"
        />
        <Form10Status
          name="checklist5"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist5status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist5
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist6"
          label="Chilled water pipe pressure test inspection @ 14 bar"
        />
        <Form10Status
          name="checklist6"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist6status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist6
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist7"
          label="Chemical flushing inspection with service provider"
        />
        <Form10Status
          name="checklist7"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist7status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist7
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist8"
          label="Water pipe pressure test inspection @ 10 bar"
        />
        <Form10Status
          name="checklist8"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist8status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist8
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist9"
          label="Chlorination treatment inspection with service provider"
        />
        <Form10Status
          name="checklist9"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist9status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist9
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist10"
          label="Fire alarm test inspection with CD consultant/agency"
        />
        <Form10Status
          name="checklist10"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist10status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist10
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist11"
          label="DB- Cold/Megger test inspection"
        />
        <Form10Status
          name="checklist11"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist11status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist11
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist12"
          label="DB- live test inspection with 3rd Party agency"
        />
        <Form10Status
          name="checklist12"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist12status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist12
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist13"
          label="LPG Pressure Test inspection with CD consultant/agency"
        />
        <Form10Status
          name="checklist13"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist13status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist13
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist14"
          label="Roof Inspection"
        />
        <Form10Status
          name="checklist14"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist14status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist14
          }
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist15"
          label="Grease Trap installation"
        />
        <Form10Status
          name="checklist15"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist15status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist15
          }
        />

        <Field.Checkbox disabled={!isEditable} name="formFields.checklist16" label="Others" />
        <Form10Status
          name="checklist16"
          isTar={isEditor}
          isTarDisabled={!isEditable && isEditor}
          isApproverDisabled={isApproverLocked && isApprover}
          isApprover={isApprover}
          disabled={
            currentForm10?.formFields.checklist16status === 'approved' ||
            isApproved ||
            !values.formFields?.checklist16
          }
        />

        <Field.Text
          name="formFields.others"
          label="Others"
          multiline
          rows={2}
          disabled={isApproved || !isEditable}
        />
      </Stack>
    </Card>
  );

  const renderTARRequest = (
    <Card>
      <CardHeader title="Requested by Contractor`'`s Representative" sx={{ mb: 3 }} />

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
            disabled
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
            disabled={!isEditable}
            name="formFields.tarApprovalDate"
            label="Approval Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderRDDEndorsement = (
    <Card>
      <CardHeader title="Endorsed by RDD Representative" sx={{ mb: 3 }} />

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
            disabled={!isEditable}
            name="formFields.rddApprovalDate"
            label="Approval Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderLandlordComments = (
    <Card>
      <CardHeader
        title="Landlord/PM-FM Inspection Witnessing Approval Status/Comments"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          disabled={!isEditable}
          name="formFields.landlorComments"
          label="Comments/Remarks"
          multiline
          rows={4}
        />
      </Stack>
    </Card>
  );

  const renderLandlordWitnessing = (
    <Card>
      <CardHeader title="Landlord/PM-FM Representative" sx={{ mb: 3 }} />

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
            name="formFields.landlordName"
            disabled
            label="Landlord/PM-FM Representative"
          />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            disabled={!isEditable}
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.landlordApprovalDate"
            label="Approval Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm10?.signatures || []} />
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
        {isApprover && (currentForm10?.statusId === 1 || currentForm10?.statusId === 5) && (
          <>
            {/* <LoadingButton
            color="inherit"
            size="large"
            variant="contained"
            type="button"
            loading={loading}
            disabled={isEditable || isSubmitting || loading}
            onClick={() => setReviewModalOpen(true)}
          >
            Reject
          </LoadingButton> */}
            <LoadingButton
              color="inherit"
              size="large"
              variant="contained"
              type="button"
              loading={loading}
              disabled={isEditable || isSubmitting || loading}
              onClick={() => saveAsDraft(5)}
            >
              Save
            </LoadingButton>
            {/* <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting || loading}
            disabled={isEditable || isSubmitting || loading}
            onClick={() => reviewAction(true)}
          >
            Approve
          </LoadingButton> */}
            <LoadingButton
              color="inherit"
              size="large"
              // variant="contained"
              variant="contained"
              type="button"
              loading={loading}
              disabled={isEditable || isSubmitting || loading}
              onClick={() => setReviewModalOpen(true)}
            >
              Change Status
            </LoadingButton>
          </>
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
              onClick={() => saveAsDraft()}
            >
              Save as draft
            </LoadingButton>
            <LoadingButton
              type="submit"
              variant="contained"
              size="large"
              loading={isSubmitting || loading}
              disabled={!isEditable || isSubmitting || loading}
            >
              {!currentForm10 ? 'Submit' : 'Save changes'}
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
      {isApprover && !isApproverLocked && currentForm10?.statusId !== 2 && (
        <Box display={'flex'} flexDirection="column" alignItems="flex-end">
          <Typography variant="caption" sx={{ mt: 1 }} textAlign={'center'}>
            Approver Note: Use "Save" button to save changes without submitting the form.
          </Typography>
        </Box>
      )}
    </Box>
  );

  return (
    <>
      {currentForm10 && <VersionList unitId={unitNo || ''} formNumber={formId} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            message={currentForm10?.reviewerComments || ''}
            statusId={currentForm10?.statusId || 0}
            upload={
              currentForm10?.reviewerUploads && currentForm10?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm10?.reviewerUploads[0].fileName,
                    downloadUrl: currentForm10?.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm10?.statusId || 0}
            formNumber={formId}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved
            nonPtlf
            description="WORK INSPECTION REQUEST"
            categoryList={categories}
          />
          {renderInspectionChecklist}
          {/* {renderTARRequest} */}
          {/* {renderRDDEndorsement} */}
          {/* {renderLandlordComments} */}
          {/* {renderLandlordWitnessing} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        unitId={unitNo || ''}
        formNumber={19}
        data={currentForm10}
      />
    </>
  );
}
