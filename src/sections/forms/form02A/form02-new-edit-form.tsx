import { toast } from 'sonner';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import Typography from '@mui/material/Typography';

import { Form, Field } from 'src/components/hook-form';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm02, Form02Schema, type Form02SchemaType } from 'src/types/forms/form02';
import { Badge } from '@mui/material';
import Chip from 'src/components/custom-chip/Chips';
import FormInformation from '../shared/FormInformation';
import Signature from 'src/components/signature/signature';
import { useCategoryStore } from 'src/store/useCategories';
import { editData, saveData, setBaseData } from 'src/lib/api';
import awsAxios from 'src/utils/aws-axios';
import { POSTPTLFAPI } from 'src/types/ptlf';
import { useRouter, usePathname } from 'next/navigation';

import { Form02ASchema, Form02ASchemaType } from 'src/types/forms/form02A';
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import { success } from 'src/theme/core';
import { set } from 'nprogress';
import ShowComment from '../confirmation-modal/show-comment';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { uuidv4 } from 'src/utils/uuidv4';
import SignatureCard from 'src/components/signature/singature-card';

type Props = {
  currentForm02?: IForm02;
  unitId: string;
};

export default function Form02ANewEditForm({ unitId, currentForm02 }: Props) {
  const router = useRouter();
  const pathName = usePathname();
  console.log('Form02ANewEditForm', currentForm02);
  const permissions = FORMFLOW['4'];
  const { categories } = useCategoryStore();
  const { user } = useAuthContext();
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isApproved = typeof currentForm02?.statusId === 'number' && currentForm02.statusId === 2;
  const isSubmitted = currentForm02?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm02?.statusId,
  });

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [submitedSignature, setSubmittedSignature] = useState(false);

  const defaultValues = useMemo(() => (currentForm02 ? currentForm02 : undefined), [currentForm02]);

  const methods = useForm<Form02ASchemaType>({
    resolver: zodResolver(Form02ASchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm02) {
          const data = await setBaseData(unitId || '', 4);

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

    setLoading(true);

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm02) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
        });

        response = serverResponse;
      }

      if (currentForm02) {
        const serverResponse = await editData(
          unitId,
          4,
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

        if (!currentForm02) {
          router.replace(permissions.link(unitId, true));
        }

        if (currentForm02) {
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

        if (!currentForm02) {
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
                field: `Submitter (${user?.role})`,
                userId: user?.PK || '',
                name: `${user?.firstName} ${user?.lastName}`,
                dateSigned: new Date().toISOString(),
              },
            ]
          );

          response = serverResponse;
        }
        if (currentForm02) {
          const serverResponse = await editData(
            unitId,
            4,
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
                field: `Submitter (${user?.role})`,
                userId: user?.PK || '',
                name: `${user?.firstName} ${user?.lastName}`,
                dateSigned: new Date().toISOString(),
              },
            ]
          );
          response = serverResponse;
        }
        if (response.success) {
          toast.success('Form submitted successfully');

          if (!currentForm02) {
            router.replace(permissions.link(unitId, true));
          }

          if (currentForm02) {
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
      unitId || '',
      4,
      {
        ...currentForm02,
        signature: [],
        statusId: 0,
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
          <Field.Text name="tenantDetails.shop" label="Shop Name" disabled />
          <Field.Text name="unitDetails.unitNumber" label="Unit Number" disabled />

          <Field.Text name="unitDetails.floor" label="Location" disabled />

          <Field.DatePicker name="Date" label="Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderTAR = (
    <Card>
      <CardHeader title="TAR" subheader="Contact Details" sx={{ mb: 3 }} />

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
          <Field.Text name="formFields.tarFirstName" label="First Name" disabled={!isEditable} />
          <Field.Text name="formFields.tarLastName" label="Last Name" disabled={!isEditable} />
          <Field.Text name="formFields.tarDesignation" label="Designation" disabled={!isEditable} />
          <Field.Text
            name="formFields.tarContactNo"
            label="Contact Number"
            disabled={!isEditable}
          />
          <Field.Text name="formFields.tarEmail" label="Email" disabled={!isEditable} />
          <Field.Text name="formFields.tarAddress" label="Address" disabled={!isEditable} />
        </Box>
      </Stack>
    </Card>
  );

  const renderDesigner = (
    <Card>
      <CardHeader title="DESIGNER" subheader="Contact Details" sx={{ mb: 3 }} action={<Chip />} />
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
          <Field.Text name="formFields.designerName" label="Name" disabled={!isEditable} />
          <Field.Text name="formFields.designerCompany" label="Company" disabled={!isEditable} />
          <Field.Text
            name="formFields.designerContactNo"
            label="Contact Number"
            disabled={!isEditable}
          />
          <Field.Text name="formFields.designerAddress" label="Address" disabled={!isEditable} />
          <Field.Text name="formFields.designerEmail" label="Email" disabled={!isEditable} />
          <Field.Text name="formFields.designerWebsite" label="Website" disabled={!isEditable} />
        </Box>

        <Typography variant="subtitle2">Required Documents</Typography>

        <Card>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Scrollbar>
              <Table>
                <TableHeadCustom
                  headLabel={[
                    { id: 'document', label: 'Document' },
                    { id: 'file', label: 'Uploaded File' },
                    { id: 'actions', label: '' },
                  ]}
                />

                {/*
                            <TableBody>
                            </TableBody>
                            */}
              </Table>
            </Scrollbar>
          </TableContainer>
        </Card>
      </Stack>
    </Card>
  );

  const renderContractor = (
    <Card>
      <CardHeader title="CONTRACTOR" subheader="Contact Details" sx={{ mb: 3 }} action={<Chip />} />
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
          <Field.Text name="formFields.contractorName" label="Name" disabled={!isEditable} />
          <Field.Text name="formFields.contractorCompany" label="Company" disabled={!isEditable} />
          <Field.Text
            name="formFields.contractorContactNo"
            label="Contact Number"
            disabled={!isEditable}
          />
          <Field.Text name="formFields.contractorAddress" label="Address" disabled={!isEditable} />
          <Field.Text name="formFields.contractorEmail" label="Email" disabled={!isEditable} />
          <Field.Text name="formFields.contractorWebsite" label="Website" disabled={!isEditable} />
        </Box>

        <Typography variant="subtitle2">Required Documents</Typography>

        <Card>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Scrollbar>
              <Table>
                <TableHeadCustom
                  headLabel={[
                    { id: 'document', label: 'Document' },
                    { id: 'file', label: 'Uploaded File' },
                    { id: 'actions', label: '' },
                  ]}
                />

                {/*
                    <TableBody>
                            </TableBody>
                            */}
              </Table>
            </Scrollbar>
          </TableContainer>
        </Card>
      </Stack>
    </Card>
  );

  const renderStatement = (
    <Card>
      <CardHeader
        title="TENANT RESPONSIBILITY STATEMENT"
        subheader="Tenant Responsibility"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          We, the tenant confirm to have read and understood the Tenant Manual and Retail Design &
          Delivery (RDD) process as well as the information pertinent to the fit-out of our unit as
          per the Lease Agreement. We confirm our responsibility to the quality of designs being
          submitted for Landlord review and work performance of our above appointed team, including
          their agents and sub-contractors. We shall ensure that they comply with the rules,
          regulations, procedures, HSE standards, work permit system and approvals required by
          Landlord/RDD team and the local authorities. We shall execute the work only in accordance
          with approved drawings. We authorize the above team to perform all the necessary required
          action including direct correspondence, communications and granting of site access upon
          approval from Landlord/RDD team.
        </Typography>
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm02?.signatures || []} />
        <Signature
          noChild
          isOpen={submitedSignature}
          formMode
          onOpenChange={setSubmittedSignature}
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
        {isApprover && currentForm02?.statusId === 1 && (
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
            variant="outlined"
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
              disabled={!isEditable}
              onClick={saveAsDraft}
            >
              Save as draft
            </LoadingButton>
            <LoadingButton
              type="button"
              variant="contained"
              size="large"
              loading={isSubmitting || loading}
              disabled={!isEditable || isSubmitting || loading}
              onClick={() => {
                setSubmittedSignature(true);
              }}
            >
              {!currentForm02 ? 'Submit' : 'Save changes'}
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
      {/* <CommentStatusModal
      open={true}
      onClose={() => {}}
      onSubmit={()=> {}}
    /> */}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          {/* {renderLease} */}
          <FormInformation
            nonPtlf
            isApproved={isApproved}
            description="TAR, DESIGNER & CONTRACTOR APPOINTMENT APPROVAL"
            categoryList={categories}
          />
          {renderTAR}
          {/* {renderDesigner}
        {renderContractor} */}
          {renderStatement}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        unitId={unitId || ''}
        formNumber={4}
        data={currentForm02}
      />
      {/* <ShowComment
      comment={currentForm02?.reviewerComments}
      status={currentForm02?.statusId}
    /> */}
    </>
  );
}
