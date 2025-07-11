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
import { type IForm18, Form18Schema, type Form18SchemaType } from 'src/types/forms/form18';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';
import { FORMFLOW } from 'src/types/forms/form-names';
import { useCategoryStore } from 'src/store/useCategories';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { useAuthContext } from 'src/auth/hooks';
import { editData, saveData, setBaseData } from 'src/lib/api';
import DisplayStatus from '../confirmation-modal/display-status';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import Form18UploadBox from './view/form18-upload';
import VersionList from 'src/components/version-list/version-list';

type Props = {
  currentForm18?: Form18SchemaType;
  unitNo?: string;
};

export const FORM18_UPLOAD_KEYS = [
  'testReportChecklist11Upload',
  'testReportChecklist12Upload',
  'testReportChecklist13Upload',
  'testReportChecklist14Upload',
  'testReportChecklist15Upload',
  'testReportChecklist16Upload',
  'testReportChecklist17Upload',
  'testReportChecklist18Upload',
  'testReportChecklist19Upload',
  'othersChecklist1Upload',
  'othersChecklist2Upload',
  'othersChecklist3Upload',
  'othersChecklist4Upload',
  'othersChecklist5Upload',
  'othersChecklist6Upload',
];

export default function Form18NewEditForm({ currentForm18, unitNo }: Props) {
  const defaultValues = useMemo(() => currentForm18, [currentForm18]);
  const params = useSearchParams();

  const permissions = FORMFLOW['28'];
  const { categories } = useCategoryStore();
  const { user } = useAuthContext();
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isApproved = typeof currentForm18?.statusId === 'number' && currentForm18.statusId === 2;
  const isSubmitted = currentForm18?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm18?.statusId,
    isPreviousVersion: params.get('version') ? true : false,
  });
  const [signatureModal, setSignatureModal] = useState(false);
  const [toRemove, setToRemove] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const methods = useForm<Form18SchemaType>({
    resolver: zodResolver(Form18Schema),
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

  const pathName = usePathname();

  const values = watch();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm18) {
          const data = await setBaseData(unitNo || '', 28);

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

  // Helper to get upload value for a given key
  const getUploadValue = (key: string) =>
    currentForm18?.uploads?.find((upload) => upload.field === key);

  // Helper to get upload File from form values
  const getUploadFile = (key: string) => (values.formFields as Record<string, unknown>)?.[key];

  // Helper to build uploads array for onSubmit
  const buildUploadsArray = () =>
    FORM18_UPLOAD_KEYS.flatMap((key) =>
      getUploadFile(key) instanceof File ? [{ field: key, file: getUploadFile(key) as File }] : []
    );

  // Helper to build formFields with fileTypeChecker for upload keys
  const buildFormFieldsWithFileTypeChecker = (formFields: any) => {
    const updatedFields = { ...formFields };
    FORM18_UPLOAD_KEYS.forEach((key) => {
      updatedFields[key] = fileTypeChecker(key, formFields[key]);
    });
    return updatedFields;
  };

  const fileTypeChecker = (keyName: string, value: any) => {
    if (value instanceof File || (typeof value === 'string' && value)) {
      return keyName;
    }
    return '';
  };

  const saveAsDraft = async () => {
    const data = values;

    setLoading(true);

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm18) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
        });

        response = serverResponse;
      }

      if (currentForm18) {
        const serverResponse = await editData(
          unitNo || '',
          28,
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

        if (!currentForm18) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm18) {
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

        if (!currentForm18) {
          const serverResponse = await saveData(
            {
              ...data,
              formFields: buildFormFieldsWithFileTypeChecker(data.formFields),
              createdBy: user?.PK || '',
              createdByName: `${user?.firstName} ${user?.lastName}`,
              statusId: 1,
            },
            buildUploadsArray(),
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
        if (currentForm18) {
          const serverResponse = await editData(
            unitNo || '',
            28,
            {
              ...data,
              formFields: buildFormFieldsWithFileTypeChecker(data.formFields),
              statusId: 1,
            },
            user?.PK || '',
            buildUploadsArray(),
            toRemove,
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

          if (!currentForm18) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm18) {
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
      28,
      {
        ...currentForm18,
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

  const renderLocalAuthorityApprovals = (
    <Card>
      <CardHeader title="LOCAL AUTHORITY APPROVALS" sx={{ mb: 3 }} />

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
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.civilDefenseFLSDrawingApproval"
            label="Civil Defense FLS drawing Approval"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.civilDefenseCompletionCertificate"
            label="Civil Defense Completion Certificate"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.civilothers"
            label="OTHERS: (Shisha, CID, CB,Health Dept, etc.)"
          />
        </Box>

        <Field.Text
          disabled={!isEditable}
          name="formFields.statusAndComments1"
          label="RDD Comments"
          multiline
          rows={3}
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
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.civilDefenseLPGdrawingsApproval"
            label="Civil Defense LPG drawings Approval (FB units)"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.municipalityBuildingApprovalCompletionCertificate"
            label="Municipality Building Approval Completion Certificate"
          />
        </Box>

        <Field.Text
          disabled={!isEditable}
          name="formFields.statusAndComments2"
          label="RDD Comments"
          multiline
          rows={3}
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
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.foodAuthority"
            label="Food Authority"
          />

          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.balady"
            label="Balady (Commercial Activity License)"
          />
        </Box>

        <Field.Text
          disabled={!isEditable}
          name="formFields.statusAndComments3"
          label="RDD Comments"
          multiline
          rows={3}
        />
      </Stack>
    </Card>
  );

  // Render upload fields next to their checkboxes
  const renderTestReportChecklists = (
    <Card>
      <CardHeader title="TEST REPORT, TESTING & COMMISIONING and CERTIFICATES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        {/* Example for testReportChecklist11 */}
        <Box display="flex" flexDirection={'column'} width="100%" gap={2}>
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.testReportChecklist11"
            label="Electrical Live Test Report by mall approved 3rd party Agency"
          />
          <Form18UploadBox
            disabled={!isEditable}
            onFileChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setValue('formFields.testReportChecklist11Upload', file);
            }}
            onRemove={() => {
              if (typeof values.formFields.testReportChecklist11Upload === 'string') {
                const fileKey = values.uploads?.find(
                  (upload) => upload.field === 'testReportChecklist11Upload'
                )?.fileKey;
                if (fileKey) setToRemove((prev) => [...prev, fileKey]);
              }
              setValue('formFields.testReportChecklist11Upload', '');
            }}
            value={currentForm18?.uploads?.find(
              (upload) => upload.field === 'testReportChecklist11Upload'
            )}
          />
        </Box>
        <Field.Text
          disabled={!isEditable}
          name="formFields.testReportComment11"
          label="RDD Comments"
          multiline
          rows={3}
        />

        <Box display="flex" flexDirection={'column'} width="100%" gap={2}>
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.testReportChecklist12"
            label="Fire Alarm Commissioning Report by mall service provider"
          />
          <Form18UploadBox
            disabled={!isEditable}
            onFileChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setValue('formFields.testReportChecklist12Upload', file);
            }}
            onRemove={() => {
              if (typeof values.formFields.testReportChecklist12Upload === 'string') {
                const fileKey = values.uploads?.find(
                  (upload) => upload.field === 'testReportChecklist12Upload'
                )?.fileKey;
                if (fileKey) setToRemove((prev) => [...prev, fileKey]);
              }
              setValue('formFields.testReportChecklist12Upload', '');
            }}
            value={currentForm18?.uploads?.find(
              (upload) => upload.field === 'testReportChecklist12Upload'
            )}
          />
        </Box>
        <Field.Text
          disabled={!isEditable}
          name="formFields.testReportComment12"
          label="RDD Comments"
          multiline
          rows={3}
        />

        <Box display="flex" flexDirection={'column'} width="100%" gap={2}>
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.testReportChecklist13"
            label="Fire Fighting System Commissioning Report by mall service provider"
          />
          <Form18UploadBox
            disabled={!isEditable}
            onFileChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setValue('formFields.testReportChecklist13Upload', file);
            }}
            onRemove={() => {
              if (typeof values.formFields.testReportChecklist13Upload === 'string') {
                const fileKey = values.uploads?.find(
                  (upload) => upload.field === 'testReportChecklist13Upload'
                )?.fileKey;
                if (fileKey) setToRemove((prev) => [...prev, fileKey]);
              }
              setValue('formFields.testReportChecklist13Upload', '');
            }}
            value={currentForm18?.uploads?.find(
              (upload) => upload.field === 'testReportChecklist13Upload'
            )}
          />
        </Box>
        <Field.Text
          disabled={!isEditable}
          name="formFields.testReportComment13"
          label="RDD Comments"
          multiline
          rows={3}
        />

        <Box display="flex" flexDirection={'column'} width="100%" gap={2}>
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.testReportChecklist14"
            label="Gas System Commissioning Report by mall service provider"
          />
          <Form18UploadBox
            disabled={!isEditable}
            onFileChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setValue('formFields.testReportChecklist14Upload', file);
            }}
            onRemove={() => {
              if (typeof values.formFields.testReportChecklist14Upload === 'string') {
                const fileKey = values.uploads?.find(
                  (upload) => upload.field === 'testReportChecklist14Upload'
                )?.fileKey;
                if (fileKey) setToRemove((prev) => [...prev, fileKey]);
              }
              setValue('formFields.testReportChecklist14Upload', '');
            }}
            value={currentForm18?.uploads?.find(
              (upload) => upload.field === 'testReportChecklist14Upload'
            )}
          />
        </Box>
        <Field.Text
          disabled={!isEditable}
          name="formFields.testReportComment14"
          label="RDD Comments"
          multiline
          rows={3}
        />

        <Box display="flex" flexDirection={'column'} width="100%" gap={2}>
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.testReportChecklist15"
            label="Lift/Elevator Commissioning Report by mall service provider"
          />
          <Form18UploadBox
            disabled={!isEditable}
            onFileChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setValue('formFields.testReportChecklist15Upload', file);
            }}
            onRemove={() => {
              if (typeof values.formFields.testReportChecklist15Upload === 'string') {
                const fileKey = values.uploads?.find(
                  (upload) => upload.field === 'testReportChecklist15Upload'
                )?.fileKey;
                if (fileKey) setToRemove((prev) => [...prev, fileKey]);
              }
              setValue('formFields.testReportChecklist15Upload', '');
            }}
            value={currentForm18?.uploads?.find(
              (upload) => upload.field === 'testReportChecklist15Upload'
            )}
          />
        </Box>
        <Field.Text
          disabled={!isEditable}
          name="formFields.testReportComment15"
          label="RDD Comments"
          multiline
          rows={3}
        />

        <Box display="flex" flexDirection={'column'} width="100%" gap={2}>
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.testReportChecklist16"
            label="Emergency Lighting Commissioning Report by mall service provider"
          />
          <Form18UploadBox
            disabled={!isEditable}
            onFileChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setValue('formFields.testReportChecklist16Upload', file);
            }}
            onRemove={() => {
              if (typeof values.formFields.testReportChecklist16Upload === 'string') {
                const fileKey = values.uploads?.find(
                  (upload) => upload.field === 'testReportChecklist16Upload'
                )?.fileKey;
                if (fileKey) setToRemove((prev) => [...prev, fileKey]);
              }
              setValue('formFields.testReportChecklist16Upload', '');
            }}
            value={currentForm18?.uploads?.find(
              (upload) => upload.field === 'testReportChecklist16Upload'
            )}
          />
        </Box>
        <Field.Text
          disabled={!isEditable}
          name="formFields.testReportComment16"
          label="RDD Comments"
          multiline
          rows={3}
        />

        <Box display="flex" flexDirection={'column'} width="100%" gap={2}>
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.testReportChecklist17"
            label="Other Systems Commissioning Report by mall service provider"
          />
          <Form18UploadBox
            disabled={!isEditable}
            onFileChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setValue('formFields.testReportChecklist17Upload', file);
            }}
            onRemove={() => {
              if (typeof values.formFields.testReportChecklist17Upload === 'string') {
                const fileKey = values.uploads?.find(
                  (upload) => upload.field === 'testReportChecklist17Upload'
                )?.fileKey;
                if (fileKey) setToRemove((prev) => [...prev, fileKey]);
              }
              setValue('formFields.testReportChecklist17Upload', '');
            }}
            value={currentForm18?.uploads?.find(
              (upload) => upload.field === 'testReportChecklist17Upload'
            )}
          />
        </Box>
        <Field.Text
          disabled={!isEditable}
          name="formFields.testReportComment17"
          label="RDD Comments"
          multiline
          rows={3}
        />

        <Box display="flex" flexDirection={'column'} width="100%" gap={2}>
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.testReportChecklist18"
            label="Final Inspection Report by mall service provider"
          />
          <Form18UploadBox
            disabled={!isEditable}
            onFileChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setValue('formFields.testReportChecklist18Upload', file);
            }}
            onRemove={() => {
              if (typeof values.formFields.testReportChecklist18Upload === 'string') {
                const fileKey = values.uploads?.find(
                  (upload) => upload.field === 'testReportChecklist18Upload'
                )?.fileKey;
                if (fileKey) setToRemove((prev) => [...prev, fileKey]);
              }
              setValue('formFields.testReportChecklist18Upload', '');
            }}
            value={currentForm18?.uploads?.find(
              (upload) => upload.field === 'testReportChecklist18Upload'
            )}
          />
        </Box>
        <Field.Text
          disabled={!isEditable}
          name="formFields.testReportComment18"
          label="RDD Comments"
          multiline
          rows={3}
        />

        <Box display="flex" flexDirection={'column'} width="100%" gap={2}>
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.testReportChecklist19"
            label="Completion Certificate by mall service provider"
          />
          <Form18UploadBox
            disabled={!isEditable}
            onFileChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setValue('formFields.testReportChecklist19Upload', file);
            }}
            onRemove={() => {
              if (typeof values.formFields.testReportChecklist19Upload === 'string') {
                const fileKey = values.uploads?.find(
                  (upload) => upload.field === 'testReportChecklist19Upload'
                )?.fileKey;
                if (fileKey) setToRemove((prev) => [...prev, fileKey]);
              }
              setValue('formFields.testReportChecklist19Upload', '');
            }}
            value={currentForm18?.uploads?.find(
              (upload) => upload.field === 'testReportChecklist19Upload'
            )}
          />
        </Box>
        <Field.Text
          disabled={!isEditable}
          name="formFields.testReportComment19"
          label="RDD Comments"
          multiline
          rows={3}
        />
      </Stack>
    </Card>
  );

  const renderArchAndMEPSnagReport = (
    <Card>
      <CardHeader title="ARCHITECTURE & MEP SNAG/PRE-OPENING REPORT" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.archSnagChecklist"
          label="Architecture Snag list completed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.archSnagComments"
          label="Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.mepSnagChecklist"
          label="MEP Snag list completed"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.mepSnagComments"
          label="Comments"
          multiline
          rows={1}
        />
      </Stack>
    </Card>
  );

  const renderOthersChecklist = (
    <Card>
      <CardHeader title="OTHERS" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.othersChecklist1"
          label="Full set RDD/Landlord stamped approved Final Architecture Design Details including Façade Structural Report with Structural Consultant's NOC and Tenant Undertaking Letter along with relevant Fire Rating Certificates of materials used"
        />
        <Form18UploadBox
          disabled={!isEditable}
          onFileChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setValue('formFields.othersChecklist1Upload', file);
          }}
          onRemove={() => {
            if (typeof values.formFields.othersChecklist1Upload === 'string') {
              const fileKey = values.uploads?.find(
                (upload) => upload.field === 'othersChecklist1Upload'
              )?.fileKey;
              if (fileKey) setToRemove((prev) => [...prev, fileKey]);
            }
            setValue('formFields.othersChecklist1Upload', '');
          }}
          value={currentForm18?.uploads?.find(
            (upload) => upload.field === 'othersChecklist1Upload'
          )}
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.othersChecklistComments1"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.othersChecklist2"
          label="Full set RDD/Landlord stamped approved Final MEP Design Details"
        />
        <Form18UploadBox
          disabled={!isEditable}
          onFileChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setValue('formFields.othersChecklist2Upload', file);
          }}
          onRemove={() => {
            if (typeof values.formFields.othersChecklist2Upload === 'string') {
              const fileKey = values.uploads?.find(
                (upload) => upload.field === 'othersChecklist2Upload'
              )?.fileKey;
              if (fileKey) setToRemove((prev) => [...prev, fileKey]);
            }
            setValue('formFields.othersChecklist2Upload', '');
          }}
          value={currentForm18?.uploads?.find(
            (upload) => upload.field === 'othersChecklist2Upload'
          )}
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.othersChecklistComments2"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.othersChecklist3"
          label="As-built Architecture and MEP drawings in PDF and CAD format"
        />
        <Form18UploadBox
          disabled={!isEditable}
          onFileChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setValue('formFields.othersChecklist3Upload', file);
          }}
          onRemove={() => {
            if (typeof values.formFields.othersChecklist3Upload === 'string') {
              const fileKey = values.uploads?.find(
                (upload) => upload.field === 'othersChecklist3Upload'
              )?.fileKey;
              if (fileKey) setToRemove((prev) => [...prev, fileKey]);
            }
            setValue('formFields.othersChecklist3Upload', '');
          }}
          value={currentForm18?.uploads?.find(
            (upload) => upload.field === 'othersChecklist3Upload'
          )}
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.othersChecklistComments3"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.othersChecklist4"
          label="Annual Maintenance Contract (AMC) copy - Fire Life Safety System from Mall Service Provider (ETECH)"
        />
        <Form18UploadBox
          disabled={!isEditable}
          onFileChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setValue('formFields.othersChecklist4Upload', file);
          }}
          onRemove={() => {
            if (typeof values.formFields.othersChecklist4Upload === 'string') {
              const fileKey = values.uploads?.find(
                (upload) => upload.field === 'othersChecklist4Upload'
              )?.fileKey;
              if (fileKey) setToRemove((prev) => [...prev, fileKey]);
            }
            setValue('formFields.othersChecklist4Upload', '');
          }}
          value={currentForm18?.uploads?.find(
            (upload) => upload.field === 'othersChecklist4Upload'
          )}
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.othersChecklistComments4"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.othersChecklist5"
          label="Annual Maintenance Contract (AMC) copy - LPG from Mall Service Provider (GASCO)"
        />
        <Form18UploadBox
          disabled={!isEditable}
          onFileChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setValue('formFields.othersChecklist5Upload', file);
          }}
          onRemove={() => {
            if (typeof values.formFields.othersChecklist5Upload === 'string') {
              const fileKey = values.uploads?.find(
                (upload) => upload.field === 'othersChecklist5Upload'
              )?.fileKey;
              if (fileKey) setToRemove((prev) => [...prev, fileKey]);
            }
            setValue('formFields.othersChecklist5Upload', '');
          }}
          value={currentForm18?.uploads?.find(
            (upload) => upload.field === 'othersChecklist5Upload'
          )}
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.othersChecklistComments5"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.othersChecklist6"
          label="Clearance of TVR invoices, fees and other charges paid"
        />
        <Form18UploadBox
          disabled={!isEditable}
          onFileChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setValue('formFields.othersChecklist6Upload', file);
          }}
          onRemove={() => {
            if (typeof values.formFields.othersChecklist6Upload === 'string') {
              const fileKey = values.uploads?.find(
                (upload) => upload.field === 'othersChecklist6Upload'
              )?.fileKey;
              if (fileKey) setToRemove((prev) => [...prev, fileKey]);
            }
            setValue('formFields.othersChecklist6Upload', '');
          }}
          value={currentForm18?.uploads?.find(
            (upload) => upload.field === 'othersChecklist6Upload'
          )}
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.othersChecklistComments6"
          label="RDD Comments"
          multiline
          rows={1}
        />
      </Stack>
    </Card>
  );

  const renderSubmittedBy = (
    <Card>
      <CardHeader title="SUBMITTED BY" sx={{ mb: 3 }} />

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
          <Field.Text disabled={!isEditable} name="TARName" value={TAR_VALUE} label="TAR" />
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
            name="formFields.tarSubmissionDate"
            label="Submission Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderCheckedBy = (
    <Card>
      <CardHeader title="RECEIVED/ CHECKED BY" sx={{ mb: 3 }} />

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
            disabled={!isEditable}
            name="RDDName"
            value={RDD_VALUE}
            label="RDD Team/ Name"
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
            name="formFields.rddCheckDate"
            label="Inspection Date"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Note: Fit-out Deposit cheque return/refund is subject to completion of above close-out
          documents
        </Typography>
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm18?.signatures || []} />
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
        {isApprover && (currentForm18?.statusId === 1 || currentForm18?.statusId === 5) && (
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
                setSignatureModal(true);
              }}
            >
              {!currentForm18 ? 'Submit' : 'Save changes'}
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
      {currentForm18 && <VersionList unitId={unitNo ?? ''} formNumber={28} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            statusId={currentForm18?.statusId || 0}
            message={currentForm18?.reviewerComments || ''}
            upload={
              currentForm18?.reviewerUploads && currentForm18?.reviewerUploads.length > 0
                ? {
                    fileName: currentForm18?.reviewerUploads[0].fileName,
                    downloadUrl: currentForm18?.reviewerUploads[0].downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm18?.statusId || 0}
            formNumber={28}
            isEditor={isEditor}
          />
          <FormInformation
            isApproved={isApproved}
            description="CLOSE-OUT DOCUMENTS LIST"
            nonPtlf
            categoryList={categories}
          />
          {renderLocalAuthorityApprovals}
          {renderTestReportChecklists}
          {renderArchAndMEPSnagReport}
          {renderOthersChecklist}
          {/* {renderSubmittedBy} */}
          {/* {renderCheckedBy} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={28}
        unitId={unitNo || ''}
        data={currentForm18}
      />
    </>
  );
}
