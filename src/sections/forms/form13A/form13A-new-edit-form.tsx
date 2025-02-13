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
import { type IForm13A, Form13ASchema, type Form13ASchemaType } from 'src/types/forms/form13A';

type Props = {
  currentForm13A?: IForm13A;
  unitNo?: string;
};

export default function Form13ANewEditForm({ currentForm13A, unitNo }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm13A),
      ...{
        fields: currentForm13A?.fields || {
          scopeOfWork: '',
          warningChecklist1: false,
          warningChecklist2: false,
          violationChecklist1: false,
          violationChecklist2: false,
          violationChecklist3: false,
          violationChecklist4: false,
          violationChecklist5: false,
          violationChecklist6: false,
          violationChecklist7: false,
          ViolationChecklist8: false,
          violationChecklist9: false,
          violationChecklist10: false,
          violationChecklist11: false,
          violationChecklist12: false,
          violationChecklist13: false,
          violationChecklist14: false,
          violationChecklist15: false,
          violationChecklist16: false,
          violationChecklist17: false,
          violationChecklist18: false,
          penalty1: 0,
          penalty2: 0,
          penalty3: 0,
          penalty4: 0,
          penalty5: 0,
          penalty6: 0,
          penalty7: 0,
          penalty8: 0,
          penalty9: 0,
          penalty10: 0,
          penalty11: 0,
          penalty12: 0,
          penalty13: 0,
          penalty14: 0,
          penalty15: 0,
          penalty16: 0,
          penalty17: 0,
          penalty18: 0,
          firstWarningChecklist: false,
          secondWarningChecklist: false,
          finalWarningChecklist: false,
          penaltyChecklist: false,
          remarks: '',
          penaltyChecklist1: false,
          penaltyChecklist2: false,
          penaltyChecklist3: false,
          penaltyChecklist4: false,
          hseOfficer: '',
          hseOfficerConfirmationDate: '',
          hseManager: '',
          hseManagerConfirmationDate: '',
          concernedDepartment: '',
          concernedDepartmentConfirmationDate: '',
        },
      },
    }),
    [currentForm13A]
  );

  const methods = useForm<Form13ASchemaType>({
    resolver: zodResolver(Form13ASchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const router = useRouter();

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentForm13A ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.product.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const renderLease = (
    <Card>
      <CardHeader
        title="Contractor's Details"
        subheader="Contractor's Information"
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
          <Field.Text name="contractorCompanyName" label="Contractor's Company Name" disabled />
          <Field.Text name="unitDetails.unitNumber" label="Unit Number" disabled />
          <Field.Text name="siteInChargeName" label="Name of Site In-Charge" disabled />
          <Field.Text name="unitDetails.floor" label="Location" disabled />
          <Field.Text name="mobileNumber" label="Mobile No." disabled />
          <Field.Text name="tenantDetails.shop" label="Shop Name" disabled />
          <Field.Text name="fields.scopeOfWork" label="Scope of Work" disabled />
          <Field.Text name="permitNumber" label="Permit No." disabled />
          <Field.DatePicker name="Date" label="Date" />
        </Box>
      </Stack>
    </Card>
  );

  const renderConnectionChecklist = (
    <Card>
      <CardHeader title="Type of Violations" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Checkbox
          name="fields.warningChecklist1"
          label="You have been observed to have committed the following violation(s) on the date and
                time stated above and are expected to rectify it by ________ to avoid penalties. SAR
                __________"
        />

        <Field.Checkbox
          name="fields.warningChecklist2"
          label="Penalty will be imposed for the violation(s) committed as highlighted below:"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Type of Violations and Penalties
        </Typography>

        <Field.Checkbox
          name="fields.violationChecklist2"
          label="Unsafe Scaffolding / working at height / falling from height hazard"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty2"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist3"
          label="Failure to wear appropriate Personal Protective Equipment (PPE)"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty3"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist4"
          label="Unsafe electrical works (poor electrical cable management)"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty4"
            label="Penalty"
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

        <Field.Checkbox name="fields.violationChecklist5" label="Smoking at restricted areas" />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty5"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist6"
          label="Failure to ensure fire safety controls during hot work"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty6"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist7"
          label="Failure to protect the area / use of substandard barriers / traffic violation"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty7"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist8"
          label="Failure to provide supervision (by the main contractor)"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty8"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist9"
          label="Failure to provide firefighting equipment /extinguishers expired / obstruct access"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty9"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist10"
          label="Incident due to unsafe condition and act"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty10"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist11"
          label="Working without work permit (Hot Work Permit) / pass / certificate"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty11"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist12"
          label="Use of unsafe equipment i.e. ladder, hand tools, MEWP, etc."
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty12"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist13"
          label="Failure to display permits / safety signage / warning notice, etc (DB)"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty13"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist14"
          label="Horseplay, fighting, misuse of facilities, theft, use of alcohol / drugs, etc"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty14"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist15"
          label="Failure to provide adequate protection causing damages to mall properties"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty15"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist16"
          label="Unauthorized work which resulted in environmental issue i.e. noise, dust, odor, etc."
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty16"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist17"
          label="Operation of equipment i.e. forklift, buggy, etc. without license or training certificate"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty17"
            label="Penalty"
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

        <Field.Checkbox
          name="fields.violationChecklist18"
          label="Others - refer to remarks below:"
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(5, 1fr)',
          }}
        >
          <Field.Text
            name="fields.penalty18"
            label="Penalty"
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
      </Stack>
    </Card>
  );

  const renderRemarks = (
    <Card>
      <CardHeader title="Remarks" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Editor name="notes" sx={{ color: 'text.secondary', textAlign: 'justify' }} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Checkbox name="fields.penaltyChecklist1" label="First Warning" />
          <Field.Checkbox name="fields.penaltyChecklist2" label="Second Warning" />
          <Field.Checkbox name="fields.penaltyChecklist3" label="Final Warning" />
          <Field.Checkbox
            name="fields.penaltyChecklist4"
            label={
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Penalty
              </Typography>
            }
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderSignatories = (
    <Card>
      <CardHeader title="Conforme" sx={{ mb: 3 }} />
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
          <Field.Text name="fields.hseOfficer" label="HSE Officer" />

          <Field.DatePicker name="fields.hseOfficerConfirmationDate" label="Confirmation Date" />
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
          <Field.Text name="fields.hseManager" label="HSE Manager" />

          <Field.DatePicker name="fields.hseManagerConfirmationDate" label="Confirmation Date" />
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
          <Field.Text name="fields.concernedDepartment" label="Concerned Department" />

          <Field.DatePicker
            name="fields.concernedDepartmentConfirmationDate"
            label="Confirmation Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          {!currentForm13A ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderLease}
        {renderConnectionChecklist}
        {renderRemarks}
        {renderSignatories}
        {renderActions}
      </Stack>
    </Form>
  );
}
