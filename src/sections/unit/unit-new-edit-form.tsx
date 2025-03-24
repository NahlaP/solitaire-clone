import { toast } from 'sonner';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import { Typography } from '@mui/material';

import { Form, Field } from 'src/components/hook-form';

import { UnitDetails } from 'src/types/forms/form';
import { TenantDetails } from 'src/types/forms/form';
import { MetaData } from 'src/types/forms/form';
import { string } from 'zod';

type Props = {
  currentUnit?: UnitDetails;
  onAddUnit?: (
    unit: UnitDetails & {
      deliveryManager: string;
      designManager: string;
      tenant: TenantDetails;
      metaData: MetaData;
      version: number;
      currentVersion: number;
    }
  ) => void;
};

export default function UnitNewEditForm({ currentUnit, onAddUnit }: Props) {
  const router = useRouter();
  const loadingSave = useBoolean();
  const loadingSend = useBoolean();

  const methods = useForm<UnitDetails>({
    defaultValues: {
      unitNumber: currentUnit?.unitNumber || '',
      area: currentUnit?.area,
      floor: currentUnit?.floor || '',
      zone: currentUnit?.zone || '',
      category: currentUnit?.category || '',
      subCategory: currentUnit?.subCategory || '',
    },
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const handleSaveAsDraft = handleSubmit(async (data) => {
    loadingSave.onTrue();

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      loadingSave.onFalse();
      router.push(paths.dashboard.invoice.root);
      console.info('DATA', JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
      loadingSave.onFalse();
    }
  });

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      toast.success(currentUnit ? 'Edit Success!' : 'Create Success!');

      const newUnit = {
        ...data, // Spread existing data if applicable
        id: Date.now(), // Temporary ID (or get it from API)
        deliveryManager: 'John Doe',
        designManager: 'Jane Smith',
        tenant: {
          retailerGroup: 'Retail Group A',
          parentCompany: 'Parent Corp',
          shop: 'Shop A',
          address: '123 Retail Street',
          leasingContactName1: 'Leasing Contact',
          leasingContactDesignation1: 'Manager',
          leasingContactNumber1: '123-456-7890',
          leasingContactEmail1: 'leasing@example.com',
          leasingContactName2: 'Leasing Contact 2',
          leasingContactDesignation2: 'Assistant Manager',
          leasingContactNumber2: '098-765-4321',
          leasingContactEmail2: 'leasing2@example.com',
          officeAddress: 'Main Office, City',
          rddContactName: 'RDD Contact',
          rddContactDesignation: 'Lead Coordinator',
          rddContactNumber: '555-555-5555',
          rddContactEmail: 'rdd@example.com',
        },
        metaData: {
          createdBy: 'Admin',
          updatedBy: 'Admin',
          dateCreated: new Date().toISOString(),
          dateUpdated: new Date().toISOString(),
        },
        version: 1,
        currentVersion: 1,
      };

      onAddUnit?.(newUnit);
      reset();
      router.push(paths.dashboard.units.new);
    } catch (error) {
      console.error(error);
    }
  });

  const renderUnitDetails = (
    <Card>
      <CardHeader title="Unit Details" subheader={<Box>Unit Information</Box>} sx={{ mb: 3 }} />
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
          <Field.Text name="unitDetails.unitNumber" label="Unit Number" />
          <Field.Text name="unitDetails.area" label="Unit Area(sqm)" />
          <Field.Text name="unitDetails.floor" label="Unit Floor" />
          <Field.Text name="unitDetails.zone" label="Unit Zone" />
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
          <Field.Select placeholder="Select Category" name="category" label="Unit Category">
            {['F&B', 'Line Shop', 'Anchor'].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Field.Select>
          <Field.Text name="subCategory" label="Sub-Category" />
        </Box>
      </Stack>
    </Card>
  );

  const renderRDDAssignment = (
    <Card>
      <CardHeader title="RDD" subheader={<Box>RDD Details</Box>} sx={{ mb: 3 }} />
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
          <Field.Text name="deliveryManager" label="Delivery Manager" disabled />
          <Field.Text name="designManager" label="Design Manager" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderTenantAssignment = (
    <Card>
      <CardHeader title="Tenant" subheader={<Box>Tenant Details</Box>} sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="tenant" label="Tenant" disabled />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="leasingAdmin" label="Leasing Admin" disabled />
          <Field.Text name="leasingOfficer" label="Leasing Officer" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        <LoadingButton
          color="inherit"
          size="large"
          variant="outlined"
          loading={loadingSave.value && isSubmitting}
          onClick={handleSaveAsDraft}
        >
          Save as draft
        </LoadingButton>
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          {!currentUnit ? 'Create' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderUnitDetails}
        {/* renderRDDAssignment */}
        {/* renderTenantAssignment */}
        {renderActions}
      </Stack>
    </Form>
  );
}
