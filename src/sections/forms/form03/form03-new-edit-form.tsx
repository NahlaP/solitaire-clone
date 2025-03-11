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
import InputAdornment from '@mui/material/InputAdornment';

// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm03, Form03Schema, type Form03SchemaType } from 'src/types/forms/form03';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm03?: IForm03;
  unitNo?: string;
};

export default function Form03NewEditForm({ currentForm03, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm03),
      ...{
        fields: currentForm03?.fields || {
          komDate: '',
          tarAppointmentDate: '',
          designerAppointmentDate: '',
          conceptDesignSubmissionDate: '',
          archDetailCompliantSubmissionDate: '',
          mepDrawingCompliantSubmissionDate: '',
          contractorAppointmentDate: '',
          fitOutAsPerLeaseDate: '',
          municipalityBuildingPermitDate: '',
          civilDefenseFireLifeSafetyApprovalDate: '',
          civilDefenseShopDrawingApprovalLPGDate: '',
          weDrawingApprovalDate: '',
          othersDate: '',
          earlyUnitHandoverDate: '',
          siteMobilizationNOCDate: '',
          leaseFitOutCommencementDate: '',
          ceilingClosureDate: '',
          shopFrontStartDate: '',
          secondFixStartDate: '',
          shopFrontCompletionAndSignageDate: '',
          mepServicesEnergisationStartDate: '',
          merchandisingStartDate: '',
          estimatedOpeningTradeDate: '',
          penalty: 0,
          time: 0,
          tarConfirmationDate: '',
          landlordConfirmationDate: '',
        },
      },
    }),
    [currentForm03]
  );

  const isApproved = currentForm03?.recordStatus === "APPROVED"

  const methods = useForm<Form03SchemaType>({
    resolver: zodResolver(Form03Schema),
    defaultValues,
  });

  const router = useRouter();

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm03 ? 'Update success!' : 'Create success!');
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

          <Field.DatePicker disabled={isApproved} name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderMilestoneList = (
    <Card>
      <CardHeader title="MILESTONE DATES as per the LEASE" subheader="Checklist" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Design
        </Typography>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          1. Kick-off Meeting
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day1"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.komDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          2. Tenant Authorized Rep(TAR) Appointment (Form 2)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day2"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.tarAppointmentDate" label="Date" />
        </Box>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          3. Designer Appointment (Form 2)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day3"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.designerAppointmentDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          4. *Concept Design Submission (Form 4)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day4"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.conceptDesignSubmissionDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          5. *ARCH Detail Design Compliant submission date 5/5a
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day5"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.archDetailCompliantSubmissionDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          6. *MEP Detail Design Compliant submission date (Form 6)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day6"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.mepDrawingCompliantSubmissionDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          7. Contractor Appointment (Form 2)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day7"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.contractorAppointmentDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          8. *Fit-out period as per the lease (no. of)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day8"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.fitOutAsPerLeaseDate" label="Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Authority
        </Typography>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          9. Municipality building permit
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day9"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.municipalityBuildingPermitDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          10. Civil Defense Fire Life Safety drawing approval
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day10"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.civilDefenseFireLifeSafetyApprovalDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          11. Civil Defense LPG drawing approval (if applicable)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day11"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.civilDefenseShopDrawingApprovalLPGDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          12. SEC/W&E drawing approval
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day12"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.weDrawingApprovalDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          13. OTHERS: CID/HA/CB/Food Authority (if applicable)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day13"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.othersDate" label="Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Execution
        </Typography>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          14. *Estimated Unit Handover/ Fit-out Commencement Date (Form 8)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day14"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.earlyUnitHandoverDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          15. Site Mobilization NOC can proceed upon compliance (Form 9)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day15"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.siteMobilizationNOCDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          16. Ceiling Closure
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day16"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.ceilingClosureDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          17. Shop Front Start
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day17"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.shopFrontStartDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          18. Second Fix Start
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day18"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.secondFixStartDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          19. Shop front Completion and Signage
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day19"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.shopFrontCompletionAndSignageDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          20. MEP Services Energization Start
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day20"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.mepServicesEnergisationStartDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          21. Merchandise/ Stocking Start
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day21"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.merchandisingStartDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          22. *Estimated Opening Date
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day22"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="fields.estimatedOpeningTradeDate" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderPenalty = (
    <Card>
      <CardHeader title="PENALTY STRUCTURE" subheader="(applicable as per Lease)" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Penalty
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="unitName"
            label="Amount"
            placeholder="0.00"
            type="number"
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Box component="span" sx={{ color: 'text.disabled' }}>
                    AED
                  </Box>
                </InputAdornment>
              ),
            }}
            disabled
          />
          <Field.Text name="Location" label="Time" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderConfirmation = (
    <Card>
      <CardHeader title="MILESTONE PROGRAM CONFIRMATION" subheader="Signatories" sx={{ mb: 3 }} />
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
          {/* TODO TO BE CHANGED LATER TAR */}
          <Field.Text name="" label="Tenant Authorized Representative(TAR)" value={"Nashwa Hijazi"} disabled />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            disabled={isApproved}
            value={"Approved"}
            autoHighlight
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker disabled={isApproved} name="fields.tarConfirmationDate" label="Confirmation Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          {/* TODO TO BE CHANGED LATER RDD */}
          <Field.Text name="" label="Landlord Representative(RDD)" value={"VILMA GANDIA"} disabled />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            disabled={isApproved}
            autoHighlight
            value={"Approved"}
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker disabled={isApproved} name="fields.landlordConfirmationDate" label="Confirmation Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm03 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved={isApproved} description="TENANT'S FIT-OUT PROGRAMME MILESTONE" />
        {renderMilestoneList}
        {renderPenalty}
        {renderConfirmation}
        {renderActions}
      </Stack>
    </Form>
  );
}
