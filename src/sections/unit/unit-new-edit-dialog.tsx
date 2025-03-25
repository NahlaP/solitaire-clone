import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { Divider } from '@mui/material';
import Card from '@mui/material/Card';
import { DateField } from '@mui/x-date-pickers/DateField';

// components
import { Form, Field } from 'src/components/hook-form';

import { Unit } from './new-unit-list';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: Unit) => void;
  unit?: Unit | null;
};

export default function NewEditUnitDialog({ open, onClose, onEditCreate, unit }: Props) {
  const methods = useForm<Unit>({
    defaultValues: {
      unitNumber: '',
      area: 0,
      location: '',
      category: '',
      subCategory: '',
      deliveryManager: '',
      designManager: '',
      leasingAdmin: '',
      leasingOfficer: '',
      version: '',
    },
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (unit) {
      reset(unit);
    } else {
      reset({
        unitNumber: '',
        area: 0,
        location: '',
        category: '',
        subCategory: '',
        deliveryManager: '',
        designManager: '',
        leasingAdmin: '',
        leasingOfficer: '',
        version: '',
      });
    }
  }, [unit, reset]);

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
      <Form methods={methods} onSubmit={handleSubmit(onEditCreate)}>
        <DialogTitle>{unit ? 'Edit Unit' : 'Add New Unit'}</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Box
              columnGap={2}
              rowGap={3}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                md: 'repeat(2, 1fr)',
              }}
            >
              <Field.Text name="unitNumber" label="Unit Number" />
              <Field.Text name="area" label="Area" />
              <Field.Text name="floor" label="Location" />
            </Box>
            <Box
              columnGap={2}
              rowGap={3}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                md: 'repeat(2, 1fr)',
              }}
            >
              <Field.Autocomplete
                name="category"
                label="Category"
                autoHighlight
                value="Line"
                options={['Line', 'F&B', 'Anchor']}
              />
              <Field.Text name="subCategory" label="Sub-Caregory" />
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
              <Field.Autocomplete
                name="deliveryManager"
                label="Delivery Manager"
                autoHighlight
                value="Not Assigned"
                options={['RDD 1', 'RDD 2', 'RDD 3']}
                disabled
              />
              <Field.Autocomplete
                name="designManager"
                label="Design Manager"
                autoHighlight
                value="Not Assigned"
                options={['RDD 1', 'RDD 2', 'RDD 3']}
                disabled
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
              <Field.Autocomplete
                name="leasingAdmin"
                label="Leasing Admin"
                autoHighlight
                value="Not Assigned"
                options={['LD 1', 'LD 2', 'LD 3']}
                disabled
              />
              <Field.Autocomplete
                name="leasingOfficer"
                label="Leasing Officer"
                autoHighlight
                value="Not Assigned"
                options={['LO 1', 'LO 2', 'LO 3']}
                disabled
              />
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            {unit ? 'Update' : 'Add'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
