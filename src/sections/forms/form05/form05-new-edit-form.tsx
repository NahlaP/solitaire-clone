import { useMemo, useCallback, useEffect, useState } from 'react';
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
import { useRouter, usePathname } from 'src/routes/hooks';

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
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import { isFieldEditable } from 'src/utils/isFieldEditable';
import { useCategoryStore } from 'src/store/useCategories';
import { editData, saveData, setBaseData } from 'src/lib/api';
import FileViwer from 'src/components/file-viewer/file-viewer';
import { cu } from '@fullcalendar/core/internal-common';
import { form } from 'src/theme/core/components/form';
import CommentStatusModal from '../confirmation-modal/coment-status-modal';
import DisplayStatus from '../confirmation-modal/display-status';
import SignatureCard from 'src/components/signature/singature-card';
import Signature from 'src/components/signature/signature';
import { uuidv4 } from 'src/utils/uuidv4';
import SubmittedAlert from '../submitted-alert/submitted-alert';
import VersionList from 'src/components/version-list/version-list';
// import { type IForm05, Form05Schema, type Form05SchemaType } from 'src/types/forms/form05';

const FILES = ['/assets/GF09/drawings/TORYARCH.pdf'];

type Props = {
  currentForm05?: IForm05;
  unitNo?: string;
};

export default function Form05NewEditForm({ currentForm05, unitNo }: Props) {
  const { categories } = useCategoryStore();

  const defaultValues = useMemo(() => (currentForm05 ? currentForm05 : undefined), [currentForm05]);

  const [loading, setLoading] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const { user } = useAuthContext();
  const permissions = FORMFLOW['9'];
  const isEditor = permissions?.submitter.some((permission) => permission === user?.role);
  const isApprover = permissions?.reviewer?.some((permission) => permission === user?.role);
  const isSubmitted = currentForm05?.statusId === 1;
  const isApproved = currentForm05?.statusId === 2;
  const isUnderReview = currentForm05?.statusId === 5;
  const isEditable = isFieldEditable({
    isEditor,
    statusId: currentForm05?.statusId,
  });
  const [files, setFiles] = useState<File[]>([]);
  const [toDelete, setToDelete] = useState<string[]>([]);
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm<Form05SchemaType>({
    resolver: zodResolver(Form05Schema),
    defaultValues,
  });

  const router = useRouter();

  const pathName = usePathname();

  const {
    reset,
    watch,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm05) {
          const data = await setBaseData(unitNo || '', 9);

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

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      setFiles((prevFiles) => [...prevFiles, ...acceptedFiles]);
    },
    [setValue]
  );

  const handleRemoveFile = useCallback((file: File | string) => {
    if (typeof file !== 'string') {
      setFiles((prevFiles) => prevFiles.filter((f) => f.name !== file.name));
    }
  }, []);

  const saveAsDraft = async () => {
    const data = values;

    try {
      let response = {
        success: false,
        message: '',
      };

      if (!currentForm05) {
        const serverResponse = await saveData(
          {
            ...data,
            statusId: 0,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          },
          files.map((file) => ({
            field: 'conceptDesign',
            file: file,
          }))
        );

        setFiles([]);

        response = serverResponse;
      }

      if (currentForm05) {
        console.log('toDelete', toDelete);

        const serverResponse = await editData(
          unitNo || '',
          9,
          {
            ...data,
            statusId: 0,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          },
          user?.PK || '',
          files.map((file) => ({
            field: 'conceptDesign',
            file: file,
          })),
          toDelete
        );

        setFiles([]);
        setToDelete([]);

        response = serverResponse;
      }

      if (response.success) {
        toast.success('Draft saved successfully');

        if (!currentForm05) {
          router.replace(permissions.link(unitNo || '', true));
        }

        if (currentForm05) {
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
      if (
        files.length === 0 &&
        (!currentForm05 || (currentForm05?.uploads && currentForm05?.uploads.length === 0))
      ) {
        toast.error('Please upload at least one file');
        return;
      }

      try {
        let response = {
          success: false,
          message: '',
        };

        if (!currentForm05) {
          const serverResponse = await saveData(
            {
              ...data,
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            files.map((file) => ({
              field: 'conceptDesign',
              file,
            })),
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

          setFiles([]);

          response = serverResponse;
        }

        if (currentForm05) {
          console.log('toDelete', toDelete);

          const serverResponse = await editData(
            unitNo || '',
            9,
            {
              ...data,
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            user?.PK || '',
            files.map((file) => ({
              field: 'conceptDesign',
              file,
            })),
            toDelete,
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

          setFiles([]);
          setToDelete([]);

          response = serverResponse;
        }

        if (response.success) {
          toast.success('Form submitted successfully');

          if (!currentForm05) {
            router.replace(permissions.link(unitNo || '', true));
          }

          if (currentForm05) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
        // toast.success(currentForm02 ? 'Edit Success!' : 'Create Success!');
      } catch (error) {
        console.log(error);
        toast.error('Error while submitting the form');
      }
    },
    (err) => {
      console.log(err);
      toast.error('Missing required formFields');
    }
  );

  const cancelSubmission = async () => {
    setLoading(true);
    const response = await editData(
      unitNo || '',
      9,
      {
        ...currentForm05,
        signatures: [],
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

  const renderFileUpload = (
    <Card>
      <CardHeader title="ARCHITECTURAL DETAIL DESIGN UPLOAD" sx={{ mb: 3 }} />

      <Box sx={{ p: 3 }}>
        {isEditable && (
          <Field.Upload
            name="photoReference"
            multiple
            disabled={!isEditable}
            // @ts-ignore
            accept={['*']}
            value={files}
            onDrop={handleDrop}
            onRemove={handleRemoveFile}
          />
        )}

        {currentForm05?.uploads && currentForm05.uploads.length > 0 && (
          <Typography sx={{ mb: 2, mt: isEditable ? 2 : 0 }}>Existing Files</Typography>
        )}

        <FileViwer edit={isEditable} files={currentForm05?.uploads || []} onChange={setToDelete} />
      </Box>
    </Card>
  );

  const renderSubmittalChecklist = (
    <Card>
      <CardHeader title="DRAWING SUBMITTAL CHECKLIST" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          1. General Arrangement/Layout
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist1"
          label="Furniture Layout"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments1"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist2"
          label="Shopwindow display"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments2"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={!isEditable} name="formFields.checklist3" label="Storage" />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments3"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          2. Service Counter design & detail
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist4"
          label="POS counter assembly blow up details with material/fin specs"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments4"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist5"
          label=" Lighting concept"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments5"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          3. Interior Finishes
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist6"
          label="Built-up wall (self-supporting secondary wall details, large section drawings, fixing and support details)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments6"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist7"
          label="Wall finishes- including blow up sections, junction/interfacing details with different materials"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments7"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist8"
          label="any built in wall units/features- full details, top and base fixing details, lighting"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments8"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist9"
          label="Waterproofing Details (as applicable for wet areas and unit with outdoor entry point)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments9"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist10"
          label="Floor finish and threshold finishes"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments10"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist11"
          label="Sub-flooring details"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments11"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist12"
          label="Ceiling finishes including features"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments12"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist13"
          label="Ceiling levels/ ceiling feature drop levels"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments13"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist14"
          label="Schedule of finishes"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments14"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist15"
          label="Schedule of doors"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments15"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist16"
          label="Branding elements & wall features"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments16"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist17"
          label="Secondary signage"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments17"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          4. FF&E Indoors - furniture schedule with:
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist18"
          label="specification/technical data sheets with supplier information"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments18"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist19"
          label="photos & references"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments19"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist20"
          label="Lighting selection for Retail areas, shopwindows/DCZ, Storage"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments20"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist21"
          label="specification/technical data sheets with supplier information"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments21"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={!isEditable} name="formFields.checklist22" label="samples" />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments22"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist23"
          label="Lighting LUX level REPORT including color temperature"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments23"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          5. Shopfront, Window Display, Design Control Zone
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist24"
          label="Type of closure, fixing and support details"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments24"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist25"
          label="lighting selection, layout and specification"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments25"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist26"
          label="photos & references"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments26"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist27"
          label="Lighting selection for shop windows, design control zones"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments27"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist28"
          label="specification/technical data sheets with supplier information"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments28"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={!isEditable} name="formFields.checklist29" label="samples" />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments29"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist30"
          label="Lighting LUX level REPORT including color temperature"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments30"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          6. Signage (4 types)-Shopfront signage design (English&Arabic, Logo) with:
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist31"
          label="signage details and specifications"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments31"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist32"
          label="installation, fixing, mounting details"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments32"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist33"
          label="full scale mock up print/template required on site for review"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments33"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist34"
          label="illuminated sample letter"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments34"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          7. Interfacing Details
        </Typography>

        <Field.Checkbox disabled={!isEditable} name="formFields.checklist35" label="Threshold" />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments35"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist36"
          label="Floor junction details"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments36"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist37"
          label="Secondary wall liner"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments37"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist38"
          label="Ceiling levels and support details"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments38"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist39"
          label="Sub flooring details (to follow landlord standard details)"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments39"
          label="Comments/Remarks"
          multiline
          rows={1}
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist40"
          label="Structural if required"
        />
        <Field.Text
          disabled={!isEditable}
          name="formFields.comments40"
          label="Comments/Remarks"
          multiline
          rows={1}
        />
      </Stack>
    </Card>
  );

  const renderSubmittalChecklistA = (
    <Card>
      <CardHeader title="Drawing Submittal Checklist" sx={{ mb: 3 }} />

      <Stack spacing={4} sx={{ p: 3 }}>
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
          disabled={!isEditable}
          name="formFields.checklist41"
          label="A. 1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist42"
          label="B. All Drawings are fully dimensioned (metric)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist43"
          label="C. All Drawings are fully referenced in English"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist44"
          label="D. Line shops and restaurants use: 1/50 scale"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist45"
          label="E. Materials are clearly referenced on drawings. Sample Board does not exceed 50cmx35cm (use more than 1 if required)"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist46"
          label="F. Actual materials sample to be included submit 1 Set"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist47"
          label="G. Names of actual manufactures to be included"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist48"
          label="H. Structural & Services Assessment"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist49"
          label="I. Tenant Variation Request (TVR) if any"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist50"
          label="J. Furniture layout plan with merchandising & services* (DB & FACP) 1:50 scale*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist51"
          label="K. Flooring Plan* 1:50 scale (except anchors)*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist52"
          label="L. Reflected Ceiling Plan with lighting and AC Diffuser, smoke detectors, sprinklers, speakers - 1:50 scale*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist53"
          label="M. Interior section elevations (all) - 1:50 scale"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist54"
          label="N. Full details in large scale drawings (junction details, termination details, fixing
                and support details) for walls, sub-flooring, flooring, joinery items, ceiling/ceiling
                features, information on menu if applicable, branding details, etc."
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist55"
          label="O. Shopfront workshop drawings- including SIGNAGE installation details & interface details with Landlord finishes-1:20 scale"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist56"
          label="P. Signage package (interior, shopfront & exterior) including package for submittal to statutory Authorities for approval - 1:20 scale."
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist57"
          label="Q. Shopfront sections (at least 1 through entrance and 1 through window display) - 1:50 scale"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist58"
          label="R. Updated Shopfront - 3D Image in color Material sample board - maximum 50cm x 35 cm*"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist59"
          label="S. Schedule of material finishes as referenced in the drawings*, structural
                calculations for special requirements, glazing, heavy equipment, safe, etc."
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist60"
          label="T. Updated Interior - 3D Images"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.checklist61"
          label="U. Interior Furniture and texture details"
        />
      </Stack>
    </Card>
  );

  const renderSignature = (
    <Card>
      <CardHeader title="SIGNATORIES" sx={{ mb: 3 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <SignatureCard signatures={currentForm05?.signatures || []} />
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
        {isApprover && (currentForm05?.statusId === 1 || currentForm05?.statusId === 5) && (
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
        {/* TODO - Uncomment after */}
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
        {!isSubmitted && isEditor && !isApproved && !isUnderReview && (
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
              {!currentForm05 ? 'Submit' : 'Save changes'}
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
      {currentForm05 && <VersionList unitId={unitNo || ''} formNumber={9} />}
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          <DisplayStatus
            statusId={currentForm05?.statusId || 0}
            message={currentForm05?.reviewerComments || ''}
            upload={
              currentForm05?.reviewerUploads && currentForm05.reviewerUploads.length > 0
                ? {
                    fileName: currentForm05?.reviewerUploads[0]?.fileName,
                    downloadUrl: currentForm05?.reviewerUploads[0]?.downloadUrl,
                  }
                : undefined
            }
          />
          <SubmittedAlert
            statusId={currentForm05?.statusId || 0}
            formNumber={9}
            isEditor={isEditor}
          />
          <FormInformation
            nonPtlf
            isApproved
            categoryList={categories}
            description="ARCHITECTURAL DETAIL DESIGN SUBMISSION LIST"
          />
          {renderFileUpload}
          {renderSubmittalChecklist}
          {renderSubmittalChecklistA}
          {/* {renderTARRequest} */}
          {/* {renderRDDComments} */}
          {renderSignature}
          {renderActions}
        </Stack>
      </Form>
      <CommentStatusModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        formNumber={9}
        unitId={unitNo || ''}
        data={currentForm05}
      />
    </>
  );
}
