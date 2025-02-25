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

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm18, Form18Schema, type Form18SchemaType } from 'src/types/forms/form18';
import { RDD_VALUE, TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm18?: IForm18;
  unitNo?: string;
};

export default function Form18NewEditForm({ currentForm18, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm18),
      ...{
        fields: currentForm18?.fields || {
          civilDefenseFLSDrawingApproval: false,
          civilDefenseCompletionCertificate: false,
          civilothers: false,
          statusAndComments1: '',
          civilDefenseLPGdrawingsApproval: false,
          municipalityBuildingApprovalCompletionCertificate: false,
          statusAndComments2: '',
          foodAuthority: false,
          balady: false,
          statusAndComments3: '',
          testReportChecklist1: false,
          testReportChecklist2: false,
          testReportChecklist3: false,
          testReportChecklist4: false,
          testReportChecklist5: false,
          testReportChecklist6: false,
          testReportChecklist7: false,
          testReportChecklist8: false,
          testReportChecklist9: false,
          testReportChecklist10: false,
          testReportChecklist11: false,
          testReportChecklist12: false,
          testReportChecklist13: false,
          testReportChecklist14: false,
          testReportChecklist15: false,
          testReportChecklist16: false,
          testReportChecklist17: false,
          testReportChecklist18: false,
          testReportChecklist19: false,
          testReportComment1: '',
          testReportComment2: '',
          testReportComment3: '',
          testReportComment4: '',
          testReportComment5: '',
          testReportComment6: '',
          testReportComment7: '',
          testReportComment8: '',
          testReportComment9: '',
          testReportComment10: '',
          testReportComment11: '',
          testReportComment12: '',
          testReportComment13: '',
          testReportComment14: '',
          testReportComment15: '',
          testReportComment16: '',
          testReportComment17: '',
          testReportComment18: '',
          testReportComment19: '',
          archSnagChecklist: false,
          mepSnagChecklist: false,
          archSnagComments: '',
          mepSnagComments: '',
          othersChecklist1: false,
          othersChecklist2: false,
          othersChecklist3: false,
          othersChecklist4: false,
          othersChecklist5: false,
          othersChecklist6: false,
          othersChecklistComments1: '',
          othersChecklistComments2: '',
          othersChecklistComments3: '',
          othersChecklistComments4: '',
          othersChecklistComments5: '',
          othersChecklistComments6: '',
          tarSubmissionDate: '',
          rddCheckDate: '',
        },
      },
    }),
    [currentForm18]
  );

  const isApproved = currentForm18?.recordStatus === "APPROVED";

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

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm18 ? 'Update success!' : 'Create success!');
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
          <Field.Autocomplete
            name="TenancyType"
            label="Tenancy Type"
            autoHighlight
            value="Line"
            disabled={isApproved}
            options={['Line', 'F&B', 'Anchor']}
          />

          <Field.DatePicker disabled={isApproved} name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderLocalAuthorityApprovals = (
    <Card>
      <CardHeader title="LOCAL AUTHORITY APPROVALS" sx={{ mb: 3 }} />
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
          <Field.Checkbox disabled={isApproved}
            name="fields.civilDefenseFLSDrawingApproval"
            label="Civil Defense FLS drawing Approval"
          />

          <Field.Checkbox disabled={isApproved}
            name="fields.civilDefenseCompletionCertificate"
            label="Civil Defense Completion Certificate"
          />

          <Field.Checkbox disabled={isApproved}
            name="fields.civilothers"
            label="OTHERS: (Shisha, CID, CB,Health Dept, etc.)"
          />
        </Box>

        <Field.Text disabled={isApproved} name="fields.statusAndComments1" label="RDD Comments" multiline rows={3} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Checkbox disabled={isApproved}
            name="fields.civilDefenseLPGdrawingsApproval"
            label="Civil Defense LPG drawings Approval (FB units)"
          />

          <Field.Checkbox disabled={isApproved}
            name="fields.municipalityBuildingApprovalCompletionCertificate"
            label="Municipality Building Approval Completion Certificate"
          />
        </Box>

        <Field.Text disabled={isApproved} name="fields.statusAndComments2" label="RDD Comments" multiline rows={3} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Checkbox disabled={isApproved} name="fields.foodAuthority" label="Food Authority" />

          <Field.Checkbox disabled={isApproved} name="fields.balady" label="Balady (Commercial Activity License)" />
        </Box>

        <Field.Text disabled={isApproved} name="fields.statusAndComments3" label="RDD Comments" multiline rows={3} />
      </Stack>
    </Card>
  );

  const renderTestReportChecklists = (
    <Card>
      <CardHeader title="TEST REPORT, TESTING & COMMISIONING and CERTIFICATES" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist1"
          label="Form 10 - Wet and dry area sub-flooring waterproofing / bitumen application, GC Screed Undertaking letter, pond test report, photos and Tenant's Waterproofing certificate, warranty and Liability Letter"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment1" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist2"
          label="Form 10 - Drainage Gravity test report"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment2" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist3"
          label="Form 10 - Cold Water Supply pressure test report"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment3" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist4"
          label="Form 12 - Cold Water Supply acitvation report, Tenant's Water & Drainage Undertaking Letter with Chlorination water quality report from approved service provider (FB Units)"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment4" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist5"
          label="Form 10 - Fire Fighting SPR pressure test report with photos and calibration certificate"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment5" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist6"
          label="Form 12 - Fire Fighting activation report with supervisory valve photos in opened position"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment6" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist7"
          label="Form 10 - Chilled Water pressure test report with photos and calibration certificate"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment7" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist8"
          label="Form 12 - Chilled Water flushing report with chemical treatment laboratory test result from mall service provider"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment8" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist9"
          label="Form 10 - Electrical Megger Test Report with calibaration certificate"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment9" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist10"
          label="Form 12 - Electrical permanent power activation report"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment10" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist11"
          label="Electrical Live Test Report by mall approved 3rd party Agency"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment11" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist12"
          label="Fire Alarm Commissioning Report by mall service provider"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment12" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist13"
          label="Fire Alarm Interface Report by mall service provider"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment13" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist14"
          label="CHW and Air balancing Test Report by mall approved 3rd Party Agency"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment14" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist15"
          label="FAHU T&C report by mall approved 3rd Party Agency"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment15" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist16"
          label="Ecology unit T&C report report by mall approved 3rd Party Agency"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment16" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist17"
          label="Fire suppression system T&C report by tenant supplier"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment17" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist18"
          label="Kitchen hood T&C report by tenant supplier"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment18" label="RDD Comments" multiline rows={3} />

        <Field.Checkbox disabled={isApproved}
          name="fields.testReportChecklist19"
          label="LPG pressure test, T&C report by Civil Defense and Mall approved service provider"
        />
        <Field.Text disabled={isApproved} name="fields.testReportComment19" label="RDD Comments" multiline rows={3} />
      </Stack>
    </Card>
  );

  const renderArchAndMEPSnagReport = (
    <Card>
      <CardHeader title="ARCHITECTURE & MEP SNAG/PRE-OPENING REPORT" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Checkbox disabled={isApproved} name="fields.archSnagChecklist" label="Architecture Snag list completed" />
        <Field.Text disabled={isApproved} name="fields.archSnagComments" label="Comments" multiline rows={1} />

        <Field.Checkbox disabled={isApproved} name="fields.mepSnagChecklist" label="MEP Snag list completed" />
        <Field.Text disabled={isApproved} name="fields.mepSnagComments" label="Comments" multiline rows={1} />
      </Stack>
    </Card>
  );

  const renderOthersChecklist = (
    <Card>
      <CardHeader title="OTHERS" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Checkbox disabled={isApproved}
          name="fields.othersChecklist1"
          label="Full set RDD/Landlord stamped approved Final Architecture Design Details including Façade Structural Report with Structural Consultant's NOC and Tenant Undertaking Letter along with relevant Fire Rating Certificates of materials used"
        />
        <Field.Text disabled={isApproved}
          name="fields.othersChecklistComments1"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.othersChecklist2"
          label="Full set RDD/Landlord stamped approved Final MEP Design Details"
        />
        <Field.Text disabled={isApproved}
          name="fields.othersChecklistComments2"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.othersChecklist3"
          label="As-built Architecture and MEP drawings in PDF and CAD format"
        />
        <Field.Text disabled={isApproved}
          name="fields.othersChecklistComments3"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.othersChecklist4"
          label="Annual Maintenance Contract (AMC) copy - Fire Life Safety System from Mall Service Provider (ETECH)"
        />
        <Field.Text disabled={isApproved}
          name="fields.othersChecklistComments4"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.othersChecklist5"
          label="Annual Maintenance Contract (AMC) copy - LPG from Mall Service Provider (GASCO)"
        />
        <Field.Text disabled={isApproved}
          name="fields.othersChecklistComments5"
          label="RDD Comments"
          multiline
          rows={1}
        />

        <Field.Checkbox disabled={isApproved}
          name="fields.othersChecklist6"
          label="Clearance of TVR invoices, fees and other charges paid"
        />
        <Field.Text disabled={isApproved}
          name="fields.othersChecklistComments6"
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
          <Field.Text disabled={isApproved} name="TARName" value={TAR_VALUE} label="TAR" />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            disabled={isApproved}
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled={isApproved} name="fields.tarSubmissionDate" label="Submission Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderCheckedBy = (
    <Card>
      <CardHeader title="RECEIVED/ CHECKED BY" sx={{ mb: 3 }} />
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
          <Field.Text disabled={isApproved} name="RDDName" value={RDD_VALUE} label="RDD Team/ Name" />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            value="Approved"
            disabled={isApproved}
            options={['Approved', 'Not Approved']}
          />

          <Field.DatePicker disabled={isApproved} name="fields.rddCheckDate" label="Inspection Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Note: Fit-out Deposit cheque return/refund is subject to completion of above close-out
          documents
        </Typography>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm18 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved={isApproved} description='CLOSE-OUT DOCUMENTS LIST' />
        {renderLocalAuthorityApprovals}
        {renderTestReportChecklists}
        {renderArchAndMEPSnagReport}
        {renderOthersChecklist}
        {renderSubmittedBy}
        {renderCheckedBy}
        {renderActions}
      </Stack>
    </Form>
  );
}
