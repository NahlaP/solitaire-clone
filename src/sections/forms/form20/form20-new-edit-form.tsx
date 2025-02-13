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
import { type IForm20, Form20Schema, type Form20SchemaType } from 'src/types/forms/form20';

const ConfirmationStatus = ['Approved', 'Not Approved'];

type Props = {
  currentForm20?: IForm20;
  unitNo?: string;
};

export default function Form20NewEditForm({ currentForm20, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm20),
      ...{
        fields: currentForm20?.fields || {
          conceptDesignSubmissionLeaseDate: '',
          conceptDesignSubmissionStartDate: '',
          conceptDesignSubmissionApproveDate: '',
          conceptDesignSubmissionDelay: '',
          detailDesignMEPSubmissionLeaseDate: '',
          detailDesignMEPSubmissionStartDate: '',
          detailDesignMEPSubmissionApproveDate: '',
          detailDesignMEPSubmissionDelay: '',
          detailDesignARCHSubmissionLeaseDate: '',
          detailDesignARCHSubmissionStartDate: '',
          detailDesignARCHSubmissionApproveDate: '',
          detailDesignARCHSubmissionDelay: '',
          leaseNotificationDate: '',
          leaseNotificationRemarks: '',
          komDate: '',
          komRemarks: '',
          lodIssuanceDate: '',
          lodIssuanceRemarks: '',
          leaseHandoverToTenantDate: '',
          leaseHandoverToTenantRemarks: '',
          handoverAsPerLeaseDate: '',
          handoverAsPerLeaseRemarks: '',
          actualHandoverToTenantDate: '',
          actualHandoverToTenantRemarks: '',
          fitOutPeriodDate: '',
          fitOutPeriodRemarks: '',
          leaseOpeningDate: '',
          leaseOpeningRemarks: '',
          fitOutWorkPermitIssuanceDate: '',
          fitOutWorkPermitIssuanceRemarks: '',
          tvrPeriodDate: '',
          tvrPeriodRemarks: '',
          fitOutCompletionDate: '',
          fitOutCompletionRemarks: '',
          authorityApprovalDate: '',
          authorityApprovalRemarks: '',
          unitMerchandiseOnDate: '',
          unitMerchandiseOnRemarks: '',
          pttSignedDate: '',
          pttSignedRemarks: '',
          closeOutDocumentsReceivedDate: '',
          closeOutDocumentsReceivedRemarks: '',
          actualOpeningDate: '',
          actualOpeningRemarks: '',
          rddConfirmationDate: '',
          landlordConfirmationDate: '',
        },
      },
    }),
    [currentForm20]
  );

  const methods = useForm<Form20SchemaType>({
    resolver: zodResolver(Form20Schema),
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
      toast.success(currentForm20 ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.product.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const renderLease = (
    <Card>
      <CardHeader title="Unit Details" subheader="Unit Information" sx={{ mb: 3 }} />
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
          <Field.DatePicker name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderDesignSubmission = (
    <Card>
      <CardHeader title="Design Submission" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          A. Concept Design Submission Date
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker
            name="fields.conceptDesignSubmissionLeaseDate"
            label="Date as per Lease/ MS Date"
          />
          <Field.DatePicker
            name="fields.conceptDesignSubmissionStartDate"
            label="Submittal Start Date"
          />
          <Field.DatePicker
            name="fields.conceptDesignSubmissionApproveDate"
            label="Actual/ Approved Date"
          />
        </Box>

        <Field.Text name="fields.conceptDesignSubmissionDelay" label="Delay" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          B. Detail Design MEP Submission Date
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker
            name="fields.detailDesignMEPSubmissionLeaseDate"
            label="Date as per Lease/ MS Date"
          />
          <Field.DatePicker
            name="fields.detailDesignMEPSubmissionStartDate"
            label="Submittal Start Date"
          />
          <Field.DatePicker
            name="fields.detailDesignMEPSubmissionApproveDate"
            label="Actual/ Approved Date"
          />
        </Box>

        <Field.Text name="fields.detailDesignMEPSubmissionDelay" label="Delay" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          C. Detail Design ARCH Submission Date
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker
            name="fields.detailDesignARCHSubmissionLeaseDate"
            label="Date as per Lease/ MS Date"
          />
          <Field.DatePicker
            name="fields.detailDesignARCHSubmissionStartDate"
            label="Submittal Start Date"
          />
          <Field.DatePicker
            name="fields.detailDesignARCHSubmissionApproveDate"
            label="Actual/ Approved Date"
          />
        </Box>

        <Field.Text
          name="fields. detailDesignARCHSubmissionDelay"
          label="Delay"
          multiline
          rows={2}
        />
      </Stack>
    </Card>
  );

  const renderFitOutSummaryReport = (
    <Card>
      <CardHeader title="Fit-Out Summary Report" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          D. Lease Notification (PTLF)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.leaseNotificationDate" label="Date" />
        </Box>

        <Field.Text name="fields.leaseNotificationRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          E. Kick Off Meeting
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.komDate" label="Date" />
        </Box>

        <Field.Text name="fields.komRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          F. LOD Issuance
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.lodIssuanceDate" label="Date" />
        </Box>

        <Field.Text name="fields.lodIssuanceRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          G. Lease Handover to Tenant (Lease Agreement Signed by both Tenant and Landlord as per
          Form 1)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.leaseHandoverToTenantDate" label="Date" />
        </Box>

        <Field.Text name="fields.leaseHandoverToTenantRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          H. Handover Date as per lease
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.handoverAsPerLeaseDate" label="Date" />
        </Box>

        <Field.Text name="fields.handoverAsPerLeaseRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          I. Actual Handover to Tenant (Site Possession)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.actualHandoverToTenantDate" label="Date" />
        </Box>

        <Field.Text
          name="fields.actualHandoverToTenantRemarks"
          label="Remarks"
          multiline
          rows={2}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          J. Fit Out Period (Days)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.fitOutPeriodDate" label="Date" />
        </Box>

        <Field.Text name="fields.fitOutPeriodRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          K. Lease Opening Date
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.leaseOpeningDate" label="Date" />
        </Box>

        <Field.Text name="fields.leaseOpeningRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          L. Fit Out Work Permit Issuance (Site Commencement Date, Pre-mob NOC issued)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.fitOutWorkPermitIssuanceDate" label="Date" />
        </Box>

        <Field.Text
          name="fields.fitOutWorkPermitIssuanceRemarks"
          label="Remarks"
          multiline
          rows={2}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          M. TVR Period (Days)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.tvrPeriodDate" label="Date" />
        </Box>

        <Field.Text name="fields.tvrPeriodRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          O. Fit Out Complete on
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.fitOutCompletionDate" label="Date" />
        </Box>

        <Field.Text name="fields.fitOutCompletionRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          P. Authority approval (Completion Certificate received)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.authorityApprovalDate" label="Date" />
        </Box>

        <Field.Text name="fields.authorityApprovalRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Q. Unit Merchandised on
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.unitMerchandiseOnDate" label="Date" />
        </Box>

        <Field.Text name="fields.unitMerchandiseOnRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          R. PTT Signed
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.pttSignedDate" label="Date" />
        </Box>

        <Field.Text name="fields.pttSignedRemarks" label="Remarks" multiline rows={2} />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          S. Close-out Documents received
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.closeOutDocumentsReceivedDate" label="Date" />
        </Box>

        <Field.Text
          name="fields.closeOutDocumentsReceivedRemarks"
          label="Remarks"
          multiline
          rows={2}
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          T. Actual Opening Date
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.DatePicker name="fields.actualOpeningDate" label="Date" />
        </Box>

        <Field.Text name="fields.actualOpeningRemarks" label="Remarks" multiline rows={2} />
      </Stack>
    </Card>
  );

  const renderSummaryFitOutDelays = (
    <Card>
      <CardHeader title="Fit-Out Summary Report" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          U. Landlord Delays:
        </Typography>

        <Field.Editor name="Notes" sx={{ color: 'text.secondary', textAlign: 'justify' }} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text name="landlordDelayDays" label="Total No. of Days Delay" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          V. Tenant Delays:
        </Typography>

        <Field.Editor name="Notes" sx={{ color: 'text.secondary', textAlign: 'justify' }} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text name="tenantDelayDays" label="Total No. of Days Delay" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text name="totalDelayDays" label="Total Fit-Out Delay by Tenant" />
        </Box>
      </Stack>
    </Card>
  );

  const renderReportIssuedBy = (
    <Card>
      <CardHeader title="Conforme" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Report Issued By
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="RDDName" label="Retail Design & Delivery Team" disabled />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={ConfirmationStatus.map((option) => option)}
            getOptionLabel={(option) => option}
            renderOption={(props, option) => (
              <li {...props} key={option}>
                {option}
              </li>
            )}
          />

          <Field.DatePicker name="fields.rddConfirmationDate" label="Confirmation Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Report Issued To
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="LandLordName" label="Landlord/ Mall Management" disabled />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            options={ConfirmationStatus.map((option) => option)}
            getOptionLabel={(option) => option}
            renderOption={(props, option) => (
              <li {...props} key={option}>
                {option}
              </li>
            )}
          />

          <Field.DatePicker name="fields.landlordConfirmationDate" label="Confirmation Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          {!currentForm20 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderLease}
        {renderDesignSubmission}
        {renderFitOutSummaryReport}
        {renderSummaryFitOutDelays}
        {renderReportIssuedBy}
        {renderActions}
      </Stack>
    </Form>
  );
}
