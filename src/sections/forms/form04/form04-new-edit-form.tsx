import { useMemo, useCallback, useEffect } from 'react';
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
import { Alert, CardContent, Link } from '@mui/material';

// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm04, Form04Schema, type Form04SchemaType } from 'src/types/forms/form04';
import PDFViewer from 'src/components/error-card/error-card';
import FormInformation from '../shared/FormInformation';
import { getFiles } from 'src/utils/get-files';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { useAuthContext } from 'src/auth/hooks';
import { useCategoryStore } from 'src/store/useCategories';
import { setBaseData } from 'src/lib/api';

type Props = {
  currentForm04?: IForm04;
  unitNo?: string;
};

const FILES = ['/assets/GF09/drawings/TORYDESIGN.pdf'];

export default function Form04NewEditForm({ currentForm04, unitNo }: Props) {

  const { categories } = useCategoryStore();

  const defaultValues = useMemo(
    () => currentForm04 ? currentForm04 : undefined,
    [currentForm04]
  );

  // access control
  const { user } = useAuthContext();
  const permissions = FORMFLOW["7"];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isSubmitted = currentForm04?.statusId === 1;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm04?.statusId,
  });
  
  
  const isApproved = currentForm04?.statusId === 2;

  const methods = useForm<Form04SchemaType>({
    resolver: zodResolver(Form04Schema),
    defaultValues,
  });

  const router = useRouter();

  const {
    reset,
    handleSubmit,
    setValue,
    getValues,
    formState: { isSubmitting },
  } = methods;
  
  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm04) {
          const data = await setBaseData(unitNo || "", 7);

          const findCategory = categories.find((category) => category.id === data.categoryId);
          const findSubCategory = categories.find((category) => category.id === data.subcategoryId);

          reset({
            ...data,
            categoryName: findCategory?.name || "",
            subcategoryName: findSubCategory?.name || "",
          });
        }
      };
  
      fetchData();
    }
  }, [categories]);

  const fetchFiles = async () => {
    const files = await getFiles(FILES);

    if (Array.isArray(files)) {
      // @ts-ignore
      setValue('photoReference', files);
    }
  };

  useEffect(() => {
    reset(defaultValues);

    fetchFiles();
  }, [currentForm04, reset, defaultValues]);

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      const newFiles = acceptedFiles.map((file) =>
        Object.assign(file, { preview: URL.createObjectURL(file) })
      );

      // const currentFiles = getValues('photoReference') || [];
      // setValue('photoReference', [...currentFiles, ...newFiles], { shouldValidate: true });
    },
    [getValues, setValue]
  );

  const handleRemoveFile = useCallback(() => {
    // setValue('photoReference', null)
  }, []);

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm04 ? 'Update success!' : 'Create success!');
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
          <Field.Text name="tenantDetails.shop" label="Shop Name" disabled />
          <Field.Text name="unitDetails.unitNumber" label="Unit Number" disabled />

          <Field.Text name="unitDetails.floor" label="Location" disabled />
          <Field.DatePicker name="Date" label="Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderFileUpload = (
    <Card>
      <CardHeader title="CONCEPT DESIGN UPLOAD" sx={{ mb: 3 }} />
      <Divider />
      <Stack spacing={3} sx={{ px: 3 }}>
        <Field.Upload
          name="photoReference"
          disabled
          multiple
          maxSize={3145728}
          onDrop={handleDrop}
          onDelete={handleRemoveFile}
        />
      </Stack>
    </Card>
  );

  const renderSubmittalChecklist = (
    <Card>
      <CardHeader title="SUBMITTAL CHECKLIST" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          Conditions:
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          1. Minimum requirements as indicated by an asterisk (*) for a submission to be accepted as
          per Lease.
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          2. All changes on revised submission to be highlighted.
        </Typography>

        <Divider />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Standard Format Required
        </Typography>

        <Field.Checkbox
          disabled={isApproved}
          name="fields.checklist1"
          label="1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF"
        />

        <Field.Checkbox
          disabled={isApproved}
          name="fields.checklist2"
          label="All Drawings are fully dimensioned (metric)"
        />

        <Field.Checkbox
          disabled={isApproved}
          name="fields.checklist3"
          label="All Drawings are fully referenced in English"
        />

        <Field.Checkbox
          disabled={isApproved}
          name="fields.checklist4"
          label="Line shops and restaurants use: 1/50 scale"
        />

        <Field.Checkbox
          disabled={isApproved}
          name="fields.checklist5"
          label="Anchors and mini-majors : 1/100 scale"
        />

        <Field.Checkbox
          disabled={isApproved}
          name="fields.checklist6"
          label="Materials are clearly referenced on drawings"
        />

        <Field.Checkbox
          disabled={isApproved}
          name="fields.checklist7"
          label="Names of materials manufactures to be included"
        />

        <Field.Checkbox
          disabled={isApproved}
          name="fields.checklist8"
          label="Photos of actual materials sample to be included"
        />

        <Field.Checkbox
          disabled={isApproved}
          name="fields.checklist9"
          label="Others - please indicate here:"
        />

        <Field.Text name="fields.others" disabled={isApproved} label="Others" multiline rows={4} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Checklist of Required Submission
        </Typography>

        <Field.Checkbox
          disabled={isApproved}
          required
          name="fields.checklist10"
          label="Furniture layout plan with merchandising & services"
        />

        <Field.Checkbox
          disabled={isApproved}
          required
          name="fields.checklist11"
          label="Flooring Plan"
        />

        <Field.Checkbox
          disabled={isApproved}
          required
          name="fields.checklist12"
          label="Reflected Ceiling Plan with lighting and AC Diffuser layout"
        />

        <Field.Checkbox
          disabled={isApproved}
          required
          name="fields.checklist13"
          label="Interior section elevation (at least 2)"
        />

        <Field.Checkbox
          disabled={isApproved}
          required
          name="fields.checklist14"
          label="Shopfront elevation with SIGNAGE"
        />

        <Field.Checkbox
          disabled={isApproved}
          required
          name="fields.checklist15"
          label="Shopfront section (at least 1 through entrance and 1 through window display)"
        />

        <Field.Checkbox
          disabled={isApproved}
          required
          name="fields.checklist16"
          label="Photos of previous shops or anything that helps explain the concept"
        />

        <Field.Checkbox
          disabled={isApproved}
          required
          name="fields.checklist17"
          label="3D rendered perspective of Shopfront with Signage minimum 3 views"
        />

        <Field.Checkbox
          disabled={isApproved}
          required
          name="fields.checklist18"
          label="3D Interior rendered perspectives with minimum 3 views"
        />
      </Stack>
    </Card>
  );

  const renderTARRequest = (
    <Card>
      <CardHeader title="SUBMITTED BY" sx={{ mb: 3 }} />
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
          <Field.Text
            name="TARName"
            label="Tenant Authorized Representative(TAR)"
            disabled
            value="Nashwa Hijazi"
          />
          <Field.Text name="TARDesignation" label="Designation" disabled />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled
            value={'Approved'}
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.tarApprovalDate" disabled label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderRDDComments = (
    <Card>
      <CardHeader title="RDD COMMENTS/ REVIEW STATUS" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          name="fields.rddComments"
          label="Comments/Remarks"
          multiline
          rows={4}
          disabled
        />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting}
          disabled
        >
          {!currentForm04 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  const errorCard = (message: string, link?: string) => {
    if (!message) return null;

    return (
      <Alert severity="error">
        {message}
        {link && (
          <a
            href="/assets/GF09/drawings/TORYDESIGN.pdf"
            target="_blank"
            rel="noreferrer"
            style={{ display: 'block' }}
          >
            Attached File
          </a>
        )}
      </Alert>
    );
  };

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        
        {/* {errorCard(currentForm04?.fields.rddComments || "", currentForm04?.version === 1 ? "/assets/GF09/drawings/TORYDESIGN.pdf":"")} */}
        <FormInformation isApproved={isApproved} description="CONCEPT DESIGN SUBMISSION LIST" nonPtlf categoryList={categories} />
        {renderFileUpload}
        {/* TODO - THIS IS STATIC */}
        {/* <PDFViewer fileUrl='/assets/GF09/drawings/TORYDESIGN.pdf' /> */}
        {renderSubmittalChecklist}
        {renderTARRequest}
        {renderRDDComments}
        {renderActions}
      </Stack>
    </Form>
  );
}
