import { toast } from 'sonner';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import Typography from '@mui/material/Typography';

import { Form, Field } from 'src/components/hook-form';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm02, Form02Schema, type Form02SchemaType } from 'src/types/forms/form02';
import { Badge } from '@mui/material';
import Chip from 'src/components/custom-chip/Chips';
import FormInformation from '../shared/FormInformation';
import Signature from 'src/components/signature/signature';

type Props = {
  currentForm02?: IForm02;
  unitId: string;
};

const defaultAttachment = [
  { id: 1, document: 'Company Profile', fileName: '', fileId: '', file: null },
  { id: 2, document: 'Trade License', fileName: '', fileId: '', file: null },
  { id: 3, document: 'List of Manpower', fileName: '', fileId: '', file: null },
  { id: 4, document: 'List of On-going Retail Projects', fileName: '', fileId: '', file: null },
  { id: 5, document: 'List of Completed Projects', fileName: '', fileId: '', file: null },
];

export default function Form02NewEditForm({ unitId, currentForm02 }: Props) {
  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm02),
      ...{
        fields: currentForm02?.fields || {
          tarName: '',
          tarDesignation: '',
          tarContactNo: '',
          tarEmail: '',
          designerName: '',
          designerContactNo: '',
          designerEmail: '',
          designerCompany: '',
          designerAddress: '',
          designerWebsite: '',
          designerAtt1Name: '',
          designerAtt1Id: '',
          designerAtt2Name: '',
          designerAtt2Id: '',
          designerAtt3Name: '',
          designerAtt3Id: '',
          designerAtt4Name: '',
          designerAtt4Id: '',
          designerAtt5Name: '',
          designerAtt5Id: '',
          contractorName: '',
          contractorContactNo: '',
          contractorEmail: '',
          contractorCompany: '',
          contractorAddress: '',
          contractorWebsite: '',
          contractorAtt1Name: '',
          contractorAtt1Id: '',
          contractorAtt2Name: '',
          contractorAtt2Id: '',
          contractorAtt3Name: '',
          contractorAtt3Id: '',
          contractorAtt4Name: '',
          contractorAtt4Id: '',
          contractorAtt5Name: '',
          contractorAtt5Id: '',
        },
      },
    }),
    [currentForm02]
  );

  const isApproved = currentForm02?.recordStatus === 'APPROVED';

  const methods = useForm<Form02SchemaType>({
    resolver: zodResolver(Form02Schema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      toast.success(currentForm02 ? 'Edit Success!' : 'Create Success!');
    } catch (error) {
      console.log(error);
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

          <Field.DatePicker name="Date" label="Date" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderTAR = (
    <Card>
      <CardHeader title="TAR" subheader="Contact Details" sx={{ mb: 3 }} action={<Chip />} />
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
          <Field.Text name="fields.tarName"  label="Name" disabled={isApproved} />
          <Field.Text name="fields.tarDesignation" label="Designation" disabled={isApproved} />
          <Field.Text name="fields.tarContactNo" label="Contact Number" disabled={isApproved} />
          <Field.Text name="fields.Email" label="Email" disabled={isApproved} />
        </Box>
      </Stack>
    </Card>
  );

  const renderDesigner = (
    <Card>
      <CardHeader title="DESIGNER" subheader="Contact Details" sx={{ mb: 3 }} action={<Chip />} />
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
          <Field.Text name="fields.designerName" label="Name" disabled={isApproved} />
          <Field.Text name="fields.designerCompany" label="Company" disabled={isApproved} />
          <Field.Text name="fields.designerContactNo" label="Contact Number" disabled={isApproved} />
          <Field.Text name="fields.designerAddress" label="Address" disabled={isApproved} />
          <Field.Text name="fields.designerEmail" label="Email" disabled={isApproved} />
          <Field.Text name="fields.designerWebsite" label="Website" disabled={isApproved} />
        </Box>

        <Typography variant="subtitle2">Required Documents</Typography>

        <Card>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Scrollbar>
              <Table>
                <TableHeadCustom
                  headLabel={[
                    { id: 'document', label: 'Document' },
                    { id: 'file', label: 'Uploaded File' },
                    { id: 'actions', label: '' },
                  ]}
                />

                {/*
                            <TableBody>
                            </TableBody>
                            */}
              </Table>
            </Scrollbar>
          </TableContainer>
        </Card>
      </Stack>
    </Card>
  );

  const renderContractor = (
    <Card>
      <CardHeader title="CONTRACTOR" subheader="Contact Details" sx={{ mb: 3 }} action={<Chip />} />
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
          <Field.Text name="fields.contractorName" label="Name" disabled />
          <Field.Text name="fields.contractorCompany" label="Company" disabled />
          <Field.Text name="fields.contractorContactNo" label="Contact Number" disabled />
          <Field.Text name="fields.contractorAddress" label="Address" disabled />
          <Field.Text name="fields.contractorEmail" label="Email" disabled />
          <Field.Text name="fields.contractorWebsite" label="Website" disabled />
        </Box>

        <Typography variant="subtitle2">Required Documents</Typography>

        <Card>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Scrollbar>
              <Table>
                <TableHeadCustom
                  headLabel={[
                    { id: 'document', label: 'Document' },
                    { id: 'file', label: 'Uploaded File' },
                    { id: 'actions', label: '' },
                  ]}
                />

                {/*
                    <TableBody>
                            </TableBody>
                            */}
              </Table>
            </Scrollbar>
          </TableContainer>
        </Card>
      </Stack>
    </Card>
  );

  const renderStatement = (
    <Card>
      <CardHeader
        title="TENANT RESPONSIBILITY STATEMENT"
        subheader="Tenant Responsibility"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          We, the tenant confirm to have read and understood the Tenant Manual and Retail Design &
          Delivery (RDD) process as well as the information pertinent to the fit-out of our unit as
          per the Lease Agreement. We confirm our responsibility to the quality of designs being
          submitted for Landlord review and work performance of our above appointed team, including
          their agents and sub-contractors. We shall ensure that they comply with the rules,
          regulations, procedures, HSE standards, work permit system and approvals required by
          Landlord/RDD team and the local authorities. We shall execute the work only in accordance
          with approved drawings. We authorize the above team to perform all the necessary required
          action including direct correspondence, communications and granting of site access upon
          approval from Landlord/RDD team.
        </Typography>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%', }}>
      <Stack spacing={3} direction="row" alignItems="flex-end" justifyContent="end" flexWrap="wrap">
        <Signature />
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isSubmitting || isApproved}>
          {!currentForm02 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {/* {renderLease} */}
        <FormInformation isApproved={isApproved} description='TAR, DESIGNER & CONTRACTOR APPOINTMENT APPROVAL'/>
        {renderTAR}
        {renderDesigner}
        {renderContractor}
        {renderStatement}
        {renderActions}
      </Stack>
    </Form>
  );
}
