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

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm19, Form19Schema, type Form19SchemaType } from 'src/types/forms/form19';
import { TAR_VALUE } from '@units/GF-09/default';
import FormInformation from '../shared/FormInformation';

type Props = {
  currentForm19?: IForm19;
  unitNo?: string;
};

export default function Form19NewEditForm({ currentForm19, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm19),
      ...{
        fields: currentForm19?.fields || {
          lateOpeningPenalty: 0,
          otherAmount: 0,
          total: 0,
          tradeDate: '',
          tarApprovalDate: '',
          rddApprovalDate: '',
          facilitiesManagementName: '',
          facilitiesManagementApprovalDate: '',
          financeDepartmentName: '',
          financeDepartmentApprovalDate: '',
          leasingDepartmentName: '',
          leasingDepartmentApprovalDate: '',
          retailRelationshipName: '',
          retailRelationshipApprovalDate: '',
          generalManagerName: '',
          generalManagerApprovalDate: '',
          remarks: '',
        },
      },
    }),
    [currentForm19]
  );

  const isApproved = currentForm19?.recordStatus === 'APPROVED';

  const methods = useForm<Form19SchemaType>({
    resolver: zodResolver(Form19Schema),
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
      toast.success(currentForm19 ? 'Update success!' : 'Create success!');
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
          <Field.Text disabled={isApproved} name="tenantDetails.shop" label="Shop Name"/>
          <Field.Text disabled={isApproved} name="unitDetails.unitNumber" label="Unit Number"/>

          <Field.Text disabled={isApproved} name="unitDetails.floor" label="Location"/>
          <Field.DatePicker disabled={isApproved} name="Date" label="Date"/>
        </Box>
      </Stack>
    </Card>
  );

  const renderpenaltyStatement = (
    <Card>
      <CardHeader
        title="Penalty Statement"
        subheader="Cost is computed based on government standards"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Penalties Due
        </Typography>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Late Opening Penalty
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text disabled={isApproved}
            name="fields.lateOpeningPenalty"
            label="Late Opening Penalty"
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
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Other Amount
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text disabled={isApproved}
            name="fields.otherAmount"
            label="Other Amount"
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
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Total
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text disabled={isApproved}
            name="fields.total"
            label="Total"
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
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          *If applicable, please refer to attached fit-out summary and calculation
        </Typography>
      </Stack>
    </Card>
  );

  const renderPermissionToTradeRequest = (
    <Card>
      <CardHeader title="Permission to Trade Request (Tenant)" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          We, the tenant confirm to have completed all works including pre-opening requirements.
          Requesting for permission to allow us to open our unit for operation to trade on date:
          ______.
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
          <Field.Text disabled={isApproved} name="tenantName" value={TAR_VALUE} label="Tenant/ TAR"/>
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker disabled={isApproved} name="fields.tarApprovalDate" label="Approval Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderPermissionToTradeLandlordNOC = (
    <Card>
      <CardHeader title="Permission to Trade-Landlord NOC" sx={{ mb: 3 }} />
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
          <Field.Text disabled={isApproved} name="RDDName" label="Retail Design & Delivery Department"/>
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker disabled={isApproved} name="fields.rddApprovalDate" label="Approval Date" />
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
          <Field.Text disabled={isApproved}
            name="fields.facilitiesManagementName"
            label="Facilities Management"
            
          />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker disabled={isApproved} name="fields.facilitiesManagementApprovalDate" label="Approval Date" />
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
          <Field.Text disabled={isApproved} name="fields.financeDepartmentName" label="Finance Department"/>
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker disabled={isApproved} name="fields.financeDepartmentApprovalDate" label="Approval Date" />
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
          <Field.Text disabled={isApproved} name="fields.leasingDepartmentName" label="Leasing Department"/>
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker disabled={isApproved} name="fields.leasingDepartmentApprovalDate" label="Approval Date" />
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
          <Field.Text disabled={isApproved} name="fields.retailRelationshipName" label="Retail Relationship"/>
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker disabled={isApproved} name="fields.retailRelationshipApprovalDate" label="Approval Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderAssetManagementApproval = (
    <Card>
      <CardHeader
        title="Landlord/PM-FM Inspection Witnessing Approval Status/Comments"
        sx={{ mb: 3 }}
      />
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
          <Field.Text disabled={isApproved} name="fields.generalManagerName" label="General Manager"/>
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            autoHighlight
            disabled={isApproved}
            value="Approved"
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker disabled={isApproved} name="fields.generalManagerApprovalDate" label="Approval Date" />
        </Box>

        <Field.Text disabled={isApproved} name="fields.remarks" label="Comments/Remarks" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm19 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation isApproved={isApproved} description='PERMISSION TO TRADE' />
        {renderpenaltyStatement}
        {renderPermissionToTradeRequest}
        {renderPermissionToTradeLandlordNOC}
        {renderAssetManagementApproval}
        {renderActions}
      </Stack>
    </Form>
  );
}
