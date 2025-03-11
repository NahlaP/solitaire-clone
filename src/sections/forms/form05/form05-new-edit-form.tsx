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

// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { IForm05, Form05Schema, type Form05SchemaType } from 'src/types/forms/form05-combined';
import PDFViewer from 'src/components/error-card/error-card';
import { Alert } from '@mui/material';
import FormInformation from '../shared/FormInformation';
import { getFiles } from 'src/utils/get-files';
// import { type IForm05, Form05Schema, type Form05SchemaType } from 'src/types/forms/form05';

const FILES = [
  '/assets/GF09/drawings/TORYARCH.pdf'
];

type Props = {
  currentForm05?: IForm05;
  unitNo?: string;
};

export default function Form05NewEditForm({ currentForm05, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm05),
      ...{
        fields: currentForm05?.fields || {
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
          checklist22: false,
          checklist23: false,
          checklist24: false,
          checklist25: false,
          checklist26: false,
          checklist27: false,
          checklist28: false,
          checklist29: false,
          checklist30: false,
          checklist31: false,
          checklist32: false,
          checklist33: false,
          checklist34: false,
          checklist35: false,
          checklist36: false,
          checklist37: false,
          checklist38: false,
          checklist39: false,
          checklist40: false,
          comments1: '',
          comments2: '',
          comments3: '',
          comments4: '',
          comments5: '',
          comments6: '',
          comments7: '',
          comments8: '',
          comments9: '',
          comments10: '',
          comments11: '',
          comments12: '',
          comments13: '',
          comments14: '',
          comments15: '',
          comments16: '',
          comments17: '',
          comments18: '',
          comments19: '',
          comments20: '',
          comments21: '',
          comments22: '',
          comments23: '',
          comments24: '',
          comments25: '',
          comments26: '',
          comments27: '',
          comments28: '',
          comments29: '',
          comments30: '',
          comments31: '',
          comments32: '',
          comments33: '',
          comments34: '',
          comments35: '',
          comments36: '',
          comments37: '',
          comments38: '',
          comments39: '',
          comments40: '',
          rddComments: '',
          tarApprovalDate: ''
        },
      },
    }),
    [currentForm05]
  );

  const isApproved = currentForm05?.recordStatus === "APPROVED" || currentForm05?.recordStatus === "REJECTED";

  const methods = useForm<Form05SchemaType>({
    resolver: zodResolver(Form05Schema),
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

  const fetchFiles = async () => {

    const files = await getFiles(FILES);

    if (Array.isArray(files)) {
      // @ts-ignore
      setValue('photoReference', files);
    }

  }

  useEffect(() => {
    reset(defaultValues);
    fetchFiles();
  }, [currentForm05, reset, defaultValues]);

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      const newFile = Object.assign(file, { preview: URL.createObjectURL(file) });

      if (file) {
        setValue('fields.file', [file], { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleRemoveFile = useCallback(() => {
    // setValue('photoReference', null)
  }, []);

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm05 ? 'Update success!' : 'Create success!');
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
          <Field.Text disabled={isApproved} name="tenantDetails.shop" label="Shop Name" />
          <Field.Text disabled={isApproved} name="unitDetails.unitNumber" label="Unit Number" />

          <Field.Text disabled={isApproved} name="unitDetails.floor" label="Location" />
          <Field.DatePicker name="Date" label="Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderFileUpload = (
    <Card>
      <CardHeader title="ARCHITECTURAL DETAIL DESIGN UPLOAD" sx={{ mb: 3 }} />
      <Divider />
      <Box sx={{ px: 3 }}>

        <Field.Upload
          name="photoReference"
          multiple
          disabled={isApproved}
          maxSize={3145728}
          onDrop={handleDrop}
          onDelete={handleRemoveFile}
          />
      </Box>
    </Card>
  );

  const renderSubmittalChecklist = (
    <Card>
      <CardHeader title="DRFAWING SUBMITTAL CHECKLIST" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          1. General Arrangement/Layout
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.checklist1" label="Furniture Layout" />
        <Field.Text disabled={isApproved} name="fields.comments1" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist2" label="Shopwindow display" />
        <Field.Text disabled={isApproved} name="fields.comments2" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist3" label="Storage" />
        <Field.Text disabled={isApproved} name="fields.comments3" label="Comments/Remarks" multiline rows={1} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          2. Service Counter design & detail
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist4"
          label="POS counter assembly blow up details with material/fin specs"
        />
        <Field.Text disabled={isApproved} name="fields.comments4" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist5" label=" Lighting concept" />
        <Field.Text disabled={isApproved} name="fields.comments5" label="Comments/Remarks" multiline rows={1} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          3. Interior Finishes
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist6"
          label="Built-up wall (self-supporting secondary wall details, large section drawings, fixing and support details)"
        />
        <Field.Text disabled={isApproved} name="fields.comments6" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist7"
          label="Wall finishes- including blow up sections, junction/interfacing details with different materials"
        />
        <Field.Text disabled={isApproved} name="fields.comments7" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist8"
          label="any built in wall units/features- full details, top and base fixing details, lighting"
        />
        <Field.Text disabled={isApproved} name="fields.comments8" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist9"
          label="Waterproofing Details (as applicable for wet areas and unit with outdoor entry point)"
        />
        <Field.Text disabled={isApproved} name="fields.comments9" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist10" label="Floor finish and threshold finishes" />
        <Field.Text disabled={isApproved} name="fields.comments10" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist11" label="Sub-flooring details" />
        <Field.Text disabled={isApproved} name="fields.comments11" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist12" label="Ceiling finishes including features" />
        <Field.Text disabled={isApproved} name="fields.comments12" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist13"
          label="Ceiling levels/ ceiling feature drop levels"
        />
        <Field.Text disabled={isApproved} name="fields.comments13" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist14" label="Schedule of finishes" />
        <Field.Text disabled={isApproved} name="fields.comments14" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist15" label="Schedule of doors" />
        <Field.Text disabled={isApproved} name="fields.comments15" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist16" label="Branding elements & wall features" />
        <Field.Text disabled={isApproved} name="fields.comments16" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist17" label="Secondary signage" />
        <Field.Text disabled={isApproved} name="fields.comments17" label="Comments/Remarks" multiline rows={1} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          4. FF&E Indoors - furniture schedule with:
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist18"
          label="specification/technical data sheets with supplier information"
        />
        <Field.Text disabled={isApproved} name="fields.comments18" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist19" label="photos & references" />
        <Field.Text disabled={isApproved} name="fields.comments19" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist20"
          label="Lighting selection for Retail areas, shopwindows/DCZ, Storage"
        />
        <Field.Text disabled={isApproved} name="fields.comments20" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist21"
          label="specification/technical data sheets with supplier information"
        />
        <Field.Text disabled={isApproved} name="fields.comments21" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist22" label="samples" />
        <Field.Text disabled={isApproved} name="fields.comments22" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist23"
          label="Lighting LUX level REPORT including color temperature"
        />
        <Field.Text disabled={isApproved} name="fields.comments23" label="Comments/Remarks" multiline rows={1} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          5. Shopfront, Window Display, Design Control Zone
        </Typography>

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist24"
          label="Type of closure, fixing and support details"
        />
        <Field.Text disabled={isApproved} name="fields.comments24" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist25"
          label="lighting selection, layout and specification"
        />
        <Field.Text disabled={isApproved} name="fields.comments25" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist26" label="photos & references" />
        <Field.Text disabled={isApproved} name="fields.comments26" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist27"
          label="Lighting selection for shop windows, design control zones"
        />
        <Field.Text disabled={isApproved} name="fields.comments27" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist28"
          label="specification/technical data sheets with supplier information"
        />
        <Field.Text disabled={isApproved} name="fields.comments28" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist29" label="samples" />
        <Field.Text disabled={isApproved} name="fields.comments29" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist30"
          label="Lighting LUX level REPORT including color temperature"
        />
        <Field.Text disabled={isApproved} name="fields.comments30" label="Comments/Remarks" multiline rows={1} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          6. Signage (4 types)-Shopfront signage design (English&Arabic, Logo) with:
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.checklist31" label="signage details and specifications" />
        <Field.Text disabled={isApproved} name="fields.comments31" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist32" label="installation, fixing, mounting details" />
        <Field.Text disabled={isApproved} name="fields.comments32" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist33"
          label="full scale mock up print/template required on site for review"
        />
        <Field.Text disabled={isApproved} name="fields.comments33" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist34" label="illuminated sample letter" />
        <Field.Text disabled={isApproved} name="fields.comments34" label="Comments/Remarks" multiline rows={1} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          7. Interfacing Details
        </Typography>

        <Field.Checkbox disabled={isApproved} name="fields.checklist35" label="Threshold" />
        <Field.Text disabled={isApproved} name="fields.comments35" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist36" label="Floor junction details" />
        <Field.Text disabled={isApproved} name="fields.comments36" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist37" label="Secondary wall liner" />
        <Field.Text disabled={isApproved} name="fields.comments37" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist38" label="Ceiling levels and support details" />
        <Field.Text disabled={isApproved} name="fields.comments38" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist39"
          label="Sub flooring details (to follow landlord standard details)"
        />
        <Field.Text disabled={isApproved} name="fields.comments39" label="Comments/Remarks" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.checklist40" label="Structural if required" />
        <Field.Text disabled={isApproved} name="fields.comments40" label="Comments/Remarks" multiline rows={1} />
      </Stack>
    </Card>
  );

  const renderSubmittalChecklistA = (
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

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist1"
          label="A. 1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist2"
          label="B. All Drawings are fully dimensioned (metric)"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist3"
          label="C. All Drawings are fully referenced in English"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist4"
          label="D. Line shops and restaurants use: 1/50 scale"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist5"
          label="E. Materials are clearly referenced on drawings. Sample Board does not exceed 50cmx35cm (use more than 1 if required)"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist6"
          label="F. Actual materials sample to be included submit 1 Set"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist7"
          label="G. Names of actual manufactures to be included"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist8" label="H. Structural & Services Assessment" />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist9" label="I. Tenant Variation Request (TVR) if any" />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist10"
          label="J. Furniture layout plan with merchandising & services* (DB & FACP) 1:50 scale*"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist11"
          label="K. Flooring Plan* 1:50 scale (except anchors)*"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist12"
          label="L. Reflected Ceiling Plan with lighting and AC Diffuser, smoke detectors, sprinklers, speakers - 1:50 scale*"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist13"
          label="M. Interior section elevations (all) - 1:50 scale"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist14"
          label="N. Full details in large scale drawings (junction details, termination details, fixing
                and support details) for walls, sub-flooring, flooring, joinery items, ceiling/ceiling
                features, information on menu if applicable, branding details, etc."
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist15"
          label="O. Shopfront workshop drawings- including SIGNAGE installation details & interface details with Landlord finishes-1:20 scale"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist16"
          label="P. Signage package (interior, shopfront & exterior) including package for submittal to statutory Authorities for approval - 1:20 scale."
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist17"
          label="Q. Shopfront sections (at least 1 through entrance and 1 through window display) - 1:50 scale"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist18"
          label="R. Updated Shopfront - 3D Image in color Material sample board - maximum 50cm x 35 cm*"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist19"
          label="S. Schedule of material finishes as referenced in the drawings*, structural
                calculations for special requirements, glazing, heavy equipment, safe, etc."
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved} name="fields.checklist20" label="T. Updated Interior - 3D Images" />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.checklist21"
          label="U. Interior Furniture and texture details"
        />
        <Field.Text disabled={isApproved}
          name='fields.checklist1comment'
          label='Comments/Remarks'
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
          {/* TODO CHANGE LATER */}
          <Field.Text disabled={isApproved} name="TARName" label="Tenant Authorized Representative(TAR)" value="Nancy Azzi" />
          <Field.Text disabled={isApproved} name="TARDesignation" label="Designation" value="Design Supervisor" />

          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value={"Approved"}
            disabled
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker name="fields.tarApprovalDate" label="Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderRDDComments = (
    <Card>
      <CardHeader title="RDD COMMENTS/ REVIEW STATUS" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text disabled={isApproved} name="fields.rddComments" label="Comments/Remarks" multiline rows={4} />
      </Stack>
    </Card>
  );

  const errorCard = (message:string) => {

    if (!message) return null;

    return (
      <Alert severity="error">
        {message}
      </Alert>
    );
  }

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm05 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {errorCard(currentForm05?.fields.rddComments || "")}
        <FormInformation isApproved={isApproved} description="ARCHITECTURAL DETAIL DESIGN SUBMISSION LIST" />
        {renderFileUpload}
        {/* <PDFViewer fileUrl='/assets/GF09/drawings/TORYARCH.pdf' /> */}
        {renderSubmittalChecklist}
        {renderSubmittalChecklistA}
        {renderTARRequest}
        {renderRDDComments}
        {renderActions}
      </Stack>
    </Form>
  );
}
