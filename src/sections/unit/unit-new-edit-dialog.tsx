import { useCallback } from 'react';
import { useForm, Controller } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { DateField } from '@mui/x-date-pickers/DateField';

// components
import { Form, Field } from 'src/components/hook-form';

import { UnitDetails, TenantDetails, MetaData } from 'src/types/forms/form';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (
    item: UnitDetails & {
      deliveryManager: string;
      designManager: string;
      tenant: TenantDetails;
      metaData: MetaData;
      version: number;
      currentVersion: number;
    }
  ) => void;
};

export default function NewEditUnitDialog({ open, onClose, onEditCreate }: Props) {
  const methods = useForm<
    UnitDetails & {
      deliveryManager: string;
      designManager: string;
      tenant: TenantDetails;
      metaData: MetaData;
      version: number;
      currentVersion: number;
    }
  >({
    defaultValues: {
      unitNumber: '',
      area: 0,
      floor: '',
      zone: '',
      category: '',
      subCategory: '',
      version: 1,
      currentVersion: 1,
      deliveryManager: '',
      designManager: '',
      tenant: {
        retailerGroup: '',
        parentCompany: '',
        shop: '',
        address: '',
        leasingContactName1: '',
        leasingContactDesignation1: '',
        leasingContactNumber1: '',
        leasingContactEmail1: '',
        leasingContactName2: '',
        leasingContactDesignation2: '',
        leasingContactNumber2: '',
        leasingContactEmail2: '',
        officeAddress: '',
        rddContactName: '',
        rddContactDesignation: '',
        rddContactNumber: '',
        rddContactEmail: '',
      },
      metaData: {
        dateCreated: new Date().toISOString(),
        dateUpdated: new Date().toISOString(),
        createdBy: 'SMT',
        updatedBy: 'SMT',
      },
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = (
    data: UnitDetails & {
      deliveryManager: string;
      designManager: string;
      tenant: TenantDetails;
      metaData: MetaData;
      version: number;
      currentVersion: number;
    }
  ) => {
    onEditCreate({
      ...data,
      metaData: {
        ...data.metaData,
        dateUpdated: new Date().toISOString(),
      },
    });
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
      <Form methods={methods}>
        <DialogTitle> Add New Unit</DialogTitle>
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
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            Add
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
