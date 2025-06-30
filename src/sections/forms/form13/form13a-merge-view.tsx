// mui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

// components
import { Field } from 'src/components/hook-form';

export default function Form13AMergeEditForm({ isEditable }: { isEditable: boolean }) {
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
          <Field.Text
            disabled={!isEditable}
            name="contractorCompanyName"
            label="Contractor's Company Name"
          />
          <Field.Text disabled={!isEditable} name="unitDetails.unitNumber" label="Unit Number" />
          <Field.Text
            disabled={!isEditable}
            name="siteInChargeName"
            label="Name of Site In-Charge"
          />
          <Field.Text disabled={!isEditable} name="unitDetails.floor" label="Location" />
          <Field.Text disabled={!isEditable} name="mobileNumber" label="Mobile No." />
          <Field.Text disabled={!isEditable} name="tenantDetails.shop" label="Shop Name" />
          <Field.Text disabled={!isEditable} name="formFields.scopeOfWork" label="Scope of Work" />
          <Field.Text disabled={!isEditable} name="permitNumber" label="Permit No." />
          <Field.DatePicker disabled={!isEditable} name="Date" label="Date" />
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
          disabled={!isEditable}
          name="formFields.warningChecklist1"
          label="You have been observed to have committed the following violation(s) on the date and
                time stated above and are expected to rectify it by ________ to avoid penalties. SAR
                __________"
        />

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.warningChecklist2"
          label="Penalty will be imposed for the violation(s) committed as highlighted below:"
        />

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Type of Violations and Penalties
        </Typography>

        <Field.Checkbox
          disabled={!isEditable}
          name="formFields.violationChecklist2"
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
            disabled={!isEditable}
            name="formFields.penalty2"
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
          disabled={!isEditable}
          name="formFields.violationChecklist3"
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
            disabled={!isEditable}
            name="formFields.penalty3"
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
          disabled={!isEditable}
          name="formFields.violationChecklist4"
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
            disabled={!isEditable}
            name="formFields.penalty4"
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
          disabled={!isEditable}
          name="formFields.violationChecklist5"
          label="Smoking at restricted areas"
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
            disabled={!isEditable}
            name="formFields.penalty5"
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
          disabled={!isEditable}
          name="formFields.violationChecklist6"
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
            disabled={!isEditable}
            name="formFields.penalty6"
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
          disabled={!isEditable}
          name="formFields.violationChecklist7"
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
            disabled={!isEditable}
            name="formFields.penalty7"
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
          disabled={!isEditable}
          name="formFields.violationChecklist8"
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
            disabled={!isEditable}
            name="formFields.penalty8"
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
          disabled={!isEditable}
          name="formFields.violationChecklist9"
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
            disabled={!isEditable}
            name="formFields.penalty9"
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
          disabled={!isEditable}
          name="formFields.violationChecklist10"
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
            disabled={!isEditable}
            name="formFields.penalty10"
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
          disabled={!isEditable}
          name="formFields.violationChecklist11"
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
            disabled={!isEditable}
            name="formFields.penalty11"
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
          disabled={!isEditable}
          name="formFields.violationChecklist12"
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
            disabled={!isEditable}
            name="formFields.penalty12"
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
          disabled={!isEditable}
          name="formFields.violationChecklist13"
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
            disabled={!isEditable}
            name="formFields.penalty13"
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
          disabled={!isEditable}
          name="formFields.violationChecklist14"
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
            disabled={!isEditable}
            name="formFields.penalty14"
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
          disabled={!isEditable}
          name="formFields.violationChecklist15"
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
            disabled={!isEditable}
            name="formFields.penalty15"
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
          disabled={!isEditable}
          name="formFields.violationChecklist16"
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
            disabled={!isEditable}
            name="formFields.penalty16"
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
          disabled={!isEditable}
          name="formFields.violationChecklist17"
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
            disabled={!isEditable}
            name="formFields.penalty17"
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
          disabled={!isEditable}
          name="formFields.violationChecklist18"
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
            disabled={!isEditable}
            name="formFields.penalty18"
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
        <Field.Editor
          name="formFields.notes"
          sx={{ color: 'text.secondary', textAlign: 'justify' }}
          readOnly={!isEditable}
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.penaltyChecklist1"
            label="First Warning"
          />
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.penaltyChecklist2"
            label="Second Warning"
          />
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.penaltyChecklist3"
            label="Final Warning"
          />
          <Field.Checkbox
            disabled={!isEditable}
            name="formFields.penaltyChecklist4"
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
          <Field.Text disabled={!isEditable} name="formFields.hseOfficer" label="HSE Officer" />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.hseOfficerConfirmationDate"
            label="Confirmation Date"
          />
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
          <Field.Text disabled={!isEditable} name="formFields.hseManager" label="HSE Manager" />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.hseManagerConfirmationDate"
            label="Confirmation Date"
          />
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
          <Field.Text
            disabled={!isEditable}
            name="formFields.concernedDepartment"
            label="Concerned Department"
          />

          <Field.DatePicker
            disabled={!isEditable}
            name="formFields.concernedDepartmentConfirmationDate"
            label="Confirmation Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  return (
    <>
      {renderLease}
      {renderConnectionChecklist}
      {renderRemarks}
      {renderSignatories}
    </>
  );
}
