import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

// mui
import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import {
  DataGrid,
  GridToolbarExport,
  GridActionsCellItem,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
} from '@mui/x-data-grid';
import InputAdornment from '@mui/material/InputAdornment';
import { FORMFLOW } from 'src/types/forms/form-names';

// routes
import { paths } from 'src/routes/paths';
import { useRouter, usePathname } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import { IInviteModel } from 'src/types/forms/types';
import { type IMaterialSample } from 'src/types/forms/formMaterialSample';
import NewMaterialDialog from './formKOM-invite-new-item-dialog';
import EmailInput from './email-input';
import { FormKOMInviteSchema, IFormKOMInvite } from 'src/types/forms/formKOM-invite';
import { zodResolver } from '@hookform/resolvers/zod';
import { editData, getFormInformation, saveData, setBaseData } from 'src/lib/api';
import { useCategoryStore } from 'src/store/useCategories';
import awsAxios from 'src/utils/aws-axios';
import { POSTPTLFAPI } from 'src/types/ptlf';
import { useAuthContext } from 'src/auth/hooks';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';

type Props = {
  currentFormMaterialSample?: IFormKOMInvite;
  unitNo?: string;
};

export default function FormKOMInviteNewEditForm({ currentFormMaterialSample, unitNo }: Props) {
  const persmission = FORMFLOW['3'];

  const { user } = useAuthContext();
  const { categories } = useCategoryStore();
  const [emails, setEmails] = useState<string[]>([]);
  const [cc, setCC] = useState<string[]>([]);
  const [bcc, setBCC] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [signatureModal, setSignatureModal] = useState(false);

  const isEditor = persmission.reviser.some((role) => user?.role.includes(role));

  const methods = useForm({
    resolver: zodResolver(FormKOMInviteSchema),
    defaultValues: currentFormMaterialSample,
  });

  const isSubmitted = currentFormMaterialSample?.statusId === 1;
  const isApproved = currentFormMaterialSample?.statusId === 2;

  useEffect(() => {
    if (currentFormMaterialSample?.formFields.to) {
      setEmails(currentFormMaterialSample.formFields.to);
    }
    if (currentFormMaterialSample?.formFields.cc) {
      setCC(currentFormMaterialSample.formFields.cc);
    }
  }, [currentFormMaterialSample]);

  const {
    reset,
    watch,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  useEffect(() => {
    setValue('formFields.to', emails.length > 0 ? emails : []);
  }, [emails]);

  useEffect(() => {
    setValue('formFields.cc', cc.length > 0 ? cc : []);
  }, [cc]);

  useEffect(() => {
    setValue('formFields.bcc', bcc.length > 0 ? bcc : []);
  }, [bcc]);

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentFormMaterialSample) {
          const data = await setBaseData(unitNo || '', 3);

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

  const savedDraft = async () => {
    setLoading(true);
    const data = values;

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentFormMaterialSample) {
        const responseData = await saveData({
          ...data,
          statusId: 0,
          createdByName: `${user?.firstName} ${user?.lastName}`,
        });

        response = responseData;
      } else {
        const responseData = await editData(
          unitNo || '',
          3,
          {
            ...data,
            statusId: 0,
            updatedByName: `${user?.firstName} ${user?.lastName}`,
          },
          user?.PK || ''
        );

        response = responseData;
      }

      if (response.success) {
        toast.success('Saved as draft');
        router.replace(`${POSTPTLFAPI}/formKOMInvite/${unitNo}/edit`);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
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

        if (!currentFormMaterialSample) {
          // console.log(user?.email)
          // console.log({
          //   ...data,
          //   formFields: {
          //     ...data.formFields,
          //     from: user?.email,
          //   },
          //   statusId: 2,
          //   createdByName: `${user?.firstName} ${user?.lastName}`,
          // });
          const responseData = await saveData(
            {
              ...data,
              formFields: {
                ...data.formFields,
                from: user?.email,
              },
              statusId: 1,
              createdByName: `${user?.firstName} ${user?.lastName}`,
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

          response = responseData;
        } else {
          const responseData = await editData(
            unitNo || '',
            3,
            {
              ...data,
              formFields: {
                ...data.formFields,
                from: user?.email,
              },
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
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

          response = responseData;
        }

        if (response.success) {
          toast.success('Form Submitted');
          if (!currentFormMaterialSample) {
            router.replace(`${POSTPTLFAPI}/formKOMInvite/${unitNo}/edit`);
          } else {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        console.error(error);
      }
    },
    (err) => {
      toast.error('Please fill in all required fields');
      console.log('error', err);
    }
  );

  const cancelSubmission = async () => {
    setLoading(true);
    const response = await editData(
      unitNo || '',
      3,
      {
        ...currentFormMaterialSample,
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

  const renderUnitDetails = (
    <Box
      display="grid"
      gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
      sx={{ m: 4 }}
    >
      <Stack spacing={1.5} sx={{ typography: 'body2', mb: 1.5 }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit No.:
          </Box>
          {}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit Name:
          </Box>
          {}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Location:
          </Box>
          {}
        </Stack>
      </Stack>
      <Stack sx={{ typography: 'body2' }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Date:
          </Box>
          {}
        </Stack>
      </Stack>
    </Box>
  );

  const renderEmailHeader = (
    <Card>
      <CardHeader title="RECIPIENT DETAILS" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <EmailInput
          label="to:"
          value={emails}
          onChange={setEmails}
          disabled={!isEditor || isApproved || isSubmitted}
        />
        <EmailInput
          label="cc:"
          value={cc}
          onChange={setCC}
          disabled={!isEditor || isApproved || isSubmitted}
        />
        <EmailInput
          label="bcc:"
          value={bcc}
          onChange={setBCC}
          disabled={!isEditor || isApproved || isSubmitted}
        />
      </Stack>
    </Card>
  );

  const renderMeetingDetails = (
    <Card>
      <CardHeader title="MEETING DETAILS" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack direction="row" spacing={3}>
          <Field.Text
            name="formFields.meetingLink"
            label="Meeting Link"
            disabled={!isEditor || isApproved || isSubmitted}
          />
          <Field.MobileDateTimePicker
            name="formFields.meetingTime"
            label="Time"
            disabled={!isEditor || isApproved || isSubmitted}
          />
        </Stack>
        <Field.Text
          name="formFields.message"
          label="Message"
          multiline
          rows={4}
          disabled={!isEditor || isApproved || isSubmitted}
        />
      </Stack>
    </Card>
  );

  const renderComment = (
    <Card>
      <CardHeader title="COMMENTS" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          name="formFields.comment"
          label="Comment"
          multiline
          rows={4}
          disabled={!isEditor || isApproved || isSubmitted}
        />
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentFormMaterialSample?.signatures || []} />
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
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        {/* {isSubmitted && (
          <LoadingButton
            type="button"
            variant="contained"
            size="large"
            loading={loading}
            onClick={cancelSubmission}
          >
            Cancel Submission
          </LoadingButton>
        )} */}
        {/* {!isApproved && isEditor && !isSubmitted && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="outlined"
            type="button"
            loading={isSubmitting}
            onClick={savedDraft}
          >
            Save as draft
          </LoadingButton>
        )} */}
        {!isApproved && isEditor && !isSubmitted && (
          <LoadingButton
            type="button"
            variant="contained"
            size="large"
            loading={isSubmitting}
            onClick={() => {
              setSignatureModal(true);
            }}
          >
            {!currentFormMaterialSample ? 'Submit' : 'Save changes'}
          </LoadingButton>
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
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack direction="column" spacing={4}>
        {renderEmailHeader}
        {renderMeetingDetails}
        {renderComment}
        {renderSignature}
        {renderActions}
      </Stack>
    </Form>
  );
}
