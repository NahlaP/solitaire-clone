import { useMemo } from 'react';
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
import { useRouter } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';

import { Form, Field } from 'src/components/hook-form';

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm05A, Form05ASchema, type Form05ASchemaType } from 'src/types/forms/form05A';

type Props = {
  currentForm05A?: IForm05A;
  unitNo?: string;
};

export default function Form05ANewEditForm({ currentForm05A, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm05A),
      ...{
        fields: currentForm05A?.fields || {
          checklist1: false,
          checklist2: false,
          checklist3: false,
          checklist4: false,
          checklist5: false,
          checklist6: false,
          checklist7: false,
          checklist8: false,
          checklist9: false,
          checklist10: false,
          checklist11: false,
          checklist12: false,
          checklist13: false,
          checklist14: false,
          checklist15: false,
          checklist16: false,
          checklist17: false,
          checklist18: false,
          checklist19: false,
          checklist20: false,
          checklist21: false,
          rddComments: '',
          tarApprovalDate: '',
        },
      },
    }),
    [currentForm05A]
  );

  const methods = useForm<Form05ASchemaType>({
    resolver: zodResolver(Form05ASchema),
    defaultValues,
  });

  const router = useRouter();

  const {
    reset,
    watch,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm05A ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.product.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const renderSubmittalChecklist = (
    <Card>
      <CardHeader title="Drawing Submittal Checklist" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          Note:
        </Typography>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          Following are mandatory DESIGN CHECKLIST to be ticked with ALL applicable drawings
          submitted as part the submission package along with the attached FORM 5 - Architectural
          Final Design Submission List. Only COMPLETE submission will be accepted for review. Please
          ensure to re-check for any missing details before sending the file/submission package to
          avoid rejection and delays in approval process due to non-compliance.
        </Typography>

        <Divider />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Checklist
        </Typography>

        <Field.Checkbox
          name="fields.checklist1"
          label="A. 1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF"
        />

        <Field.Checkbox
          name="fields.checklist2"
          label="B. All Drawings are fully dimensioned (metric)"
        />

        <Field.Checkbox
          name="fields.checklist3"
          label="C. All Drawings are fully referenced in English"
        />

        <Field.Checkbox
          name="fields.checklist4"
          label="D. Line shops and restaurants use: 1/50 scale"
        />

        <Field.Checkbox
          name="fields.checklist5"
          label="E. Materials are clearly referenced on drawings. Sample Board does not exceed 50cmx35cm (use more than 1 if required)"
        />

        <Field.Checkbox
          name="fields.checklist6"
          label="F. Actual materials sample to be included submit 1 Set"
        />

        <Field.Checkbox
          name="fields.checklist7"
          label="G. Names of actual manufactures to be included"
        />

        <Field.Checkbox name="fields.checklist8" label="H. Structural & Services Assessment" />

        <Field.Checkbox name="fields.checklist9" label="I. Tenant Variation Request (TVR) if any" />

        <Field.Checkbox
          name="fields.checklist10"
          label="J. Furniture layout plan with merchandising & services* (DB & FACP) 1:50 scale*"
        />

        <Field.Checkbox
          name="fields.checklist11"
          label="K. Flooring Plan* 1:50 scale (except anchors)*"
        />

        <Field.Checkbox
          name="fields.checklist12"
          label="L. Reflected Ceiling Plan with lighting and AC Diffuser, smoke detectors, sprinklers, speakers - 1:50 scale*"
        />

        <Field.Checkbox
          name="fields.checklist13"
          label="M. Interior section elevations (all) - 1:50 scale"
        />

        <Field.Checkbox
          name="fields.checklist14"
          label="N. Full details in large scale drawings (junction details, termination details, fixing
                and support details) for walls, sub-flooring, flooring, joinery items, ceiling/ceiling
                features, information on menu if applicable, branding details, etc."
        />

        <Field.Checkbox
          name="fields.checklist15"
          label="O. Shopfront workshop drawings- including SIGNAGE installation details & interface details with Landlord finishes-1:20 scale"
        />

        <Field.Checkbox
          name="fields.checklist16"
          label="P. Signage package (interior, shopfront & exterior) including package for submittal to statutory Authorities for approval - 1:20 scale."
        />

        <Field.Checkbox
          name="fields.checklist17"
          label="Q. Shopfront sections (at least 1 through entrance and 1 through window display) - 1:50 scale"
        />

        <Field.Checkbox
          name="fields.checklist18"
          label="R. Updated Shopfront - 3D Image in color Material sample board - maximum 50cm x 35 cm*"
        />

        <Field.Checkbox
          name="fields.checklist19"
          label="S. Schedule of material finishes as referenced in the drawings*, structural
                calculations for special requirements, glazing, heavy equipment, safe, etc."
        />

        <Field.Checkbox name="fields.checklist20" label="T. Updated Interior - 3D Images" />

        <Field.Checkbox
          name="fields.checklist21"
          label="U. Interior Furniture and texture details"
        />
      </Stack>
    </Card>
  );

  const renderTARRequest = (
    <Card>
      <CardHeader title="Submitted by" sx={{ mb: 3 }} />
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
          <Field.Text name="TARName" label="Tenant Authorized Representative(TAR)" disabled />
          <Field.Text name="TARDesignation" label="Designation" disabled />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.tarApprovalDate" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          {!currentForm05A ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderSubmittalChecklist}
        {renderTARRequest}
        {renderActions}
      </Stack>
    </Form>
  );
}
