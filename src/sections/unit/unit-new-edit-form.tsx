import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import {
  Box,
  Stack,
  Dialog,
  Button,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Card,
} from '@mui/material';
import { LoadingButton } from '@mui/lab';

// components
import { Form, Field } from 'src/components/hook-form';

import { type IUnit } from 'src/types/unit';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: IUnit) => void;
  newId: number;
  currentUnit?: IUnit | null;
};

export default function UnitNewEditForm({
  open,
  onClose,
  onEditCreate,
  newId,
  currentUnit,
}: Props) {
  const methods = useForm<IUnit>({
    defaultValues: {
      id: newId,
      unitNumber: '',
      area: 0,
      location: '',
      category: '',
      subCategory: '',
      deliveryManager: '',
      designManager: '',
      leasingAdmin: '',
      leasingOfficer: '',
      dateCreated: '',
      version: '',
    },
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (currentUnit) {
      reset(currentUnit);
    } else {
      reset({
        id: newId,
        unitNumber: '',
        area: 0,
        location: '',
        category: '',
        subCategory: '',
        deliveryManager: '',
        designManager: '',
        leasingAdmin: '',
        leasingOfficer: '',
        dateCreated: new Date().toISOString().split('T')[0],
        version: '',
      });
    }
  }, [currentUnit, newId, reset]);

  const onSubmit = (data: IUnit) => {
    console.log('Submitted Data:', data);
    onEditCreate(data);
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
      <Form methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>{currentUnit ? 'Edit Unit' : 'Add New Unit'}</DialogTitle>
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
              mt={1}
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
            {currentUnit ? 'Update' : 'Add'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
