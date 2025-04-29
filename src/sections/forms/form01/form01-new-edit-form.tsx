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

import { Form, Field } from 'src/components/hook-form';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm01, Form01Schema, type Form01SchemaType } from 'src/types/forms/form01';
import { Typography } from '@mui/material';
import FormInformation from '../shared/FormInformation';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Signature from 'src/components/signature/signature';

type Props = {
  currentForm01?: IForm01;
  unitId: string;
};

export default function Form01NewEditForm({ unitId, currentForm01 }: Props) {
  const router = useRouter();

  const loadingSave = useBoolean();

  const loadingSend = useBoolean();

  const defaultValues = useMemo(
    () => ({
      ...SetFormDefaultValues(currentForm01),
      
      ...{
        fields: currentForm01?.fields || {
          permittedUse: '',
          areaComment: '',
          commencementDate: '',
          commencementComment: '',
          estimatedOpeningDate: '',
          estimatedOpeningComment: '',
          leaseExpiryDate: '',
          leaseExpiryComment: '',
          buildingOpeningDate: '',
          buildingOpeningComment: '',
          handOverDate: '',
          handoverComment: '',
          conceptDesignDate: '',
          conceptDesignComment: '',
          detailedDesignDate: '',
          detailedDesignComment: '',
          dateIssued: '',
          notifiedBy: '',
          dateContacted: '',
        },
      },
    }),
    [currentForm01]
  );

  const isApproved = defaultValues.recordStatus === "APPROVED"

  const methods = useForm<Form01SchemaType>({
    resolver: zodResolver(Form01Schema),
    defaultValues,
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
      toast.success(currentForm01 ? 'Edit Success!' : 'Create Success!');
    } catch (error) {
      console.log(error);
    }
  });

  const downloadPDF = async () => {
    const element = document.getElementById('form01');
    if (!element) {
      toast.error('Unable to find the content to generate the PDF.');
      return;
    }
  
    try {
      const canvas = await html2canvas(element, { scale: 2 }); // Increase scale for better quality
      const imgData = canvas.toDataURL('image/png');
  
      const pdf = new jsPDF('p', 'mm', 'a4'); // A4 size in portrait mode
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
  
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
  
      // Calculate the height of the image in PDF units
      const imgHeightInPDF = (imgHeight * pdfWidth) / imgWidth;
  
      let y = 0; // Vertical offset for each page
  
      while (y < imgHeightInPDF) {
        pdf.addImage(
          imgData,
          'PNG',
          0,
          -y, // Offset the image to simulate scrolling
          pdfWidth,
          imgHeightInPDF
        );
  
        y += pdfHeight; // Move to the next page
        if (y < imgHeightInPDF) {
          pdf.addPage(); // Add a new page if content overflows
        }
      }
  
      pdf.save('download.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate the PDF.');
    }
  };

  const renderTenancy = (
    <Card>
      <CardHeader
        title="TENANCY LOCATION"
        subheader={
          <Box>
            Development and Unit Information
          </Box>
            
        }
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="tenantDetails.shop" label="Development" disabled={isApproved} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text disabled={isApproved} name="unitDetails.unitNumber" label="Unit Number" />
          <Field.Text disabled={isApproved} name="unitDetails.area" label="Unit Area(sqm)" />
          <Field.Text disabled={isApproved} name="unitDetails.floor" label="Unit Floor" />
          <Field.Text disabled={isApproved} name="unitDetails.zone" label="Unit Zone" />
          <Field.Select
            placeholder='Select Category'
            name="unitDetails.category"
            label="Unit Category"
            disabled={isApproved}
            
          >
            {["F&B", "Line Shop", "Anchor"].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Field.Select>
          <Field.Text disabled={isApproved} name="unitDetails.subCategory" label="Sub-Category" />
        </Box>

        <Field.Text disabled={isApproved} name="fields.areaComment" label="Area / Comment" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderContactDetails = (
    <Card>
      <CardHeader
        title="TENANT CONTACT DETAILS"
        subheader="Leasing and Tenant Contact Details"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text disabled={isApproved} name="tenantDetails.retailerGroup" label="Parent Company/ Group" />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text disabled={isApproved} name="tenantDetails.parentCompany" label="Proposed Tenant's Company Name" />
          <Field.Text disabled={isApproved} name="CompanyCode" label="Company Code" />
        </Box>

        <Field.Text disabled={isApproved} name="tenantDetails.shop" label="Proposed Shop / Trade Name" />
        <Field.Text disabled={isApproved} name="fields.permittedUse" label="Permitted Use" multiline rows={4} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text disabled={isApproved} name="tenantDetails.leasingContactName1" label="Leasing Contact Person" />
          <Field.Text disabled={isApproved} name="tenantDetails.leasingContactDesignation1" label="Designation" />
          <Field.Text disabled={isApproved} name="tenantDetails.leasingContactNumber1" label="Telephone / Mobile Number" />
          <Field.Text disabled={isApproved} name="tenantDetails.leasingContactEmail1" label="Email" />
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
          <Field.Text disabled={isApproved} name="tenantDetails.leasingContactName2" label="Leasing Contact Person" />
          <Field.Text disabled={isApproved} name="tenantDetails.leasingContactDesignation2" label="Designation" />
          <Field.Text disabled={isApproved} name="tenantDetails.leasingContactNumber2" label="Telephone / Mobile Number" />
          <Field.Text disabled={isApproved} name="tenantDetails.leasingContactEmail2" label="Email" />
        </Box>

        <Field.Text disabled={isApproved} name="tenantDetails.officeAddress" label="Office Address" multiline rows={4} />
        <Field.Text disabled={isApproved} name="tenantDetails.contactComments" label="Comments" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderKeyDates = (
    <Card>
      <CardHeader
        title="KEY DATES AS PER OFFER LETTER"
        subheader="Design, Handover and Fit Out Dates"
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
          <Field.Text disabled={isApproved} name="term" label="Term" />
          <Field.Text disabled={isApproved}
            name="fitOutPeriodDays"
            label="Fit Out Period (Days)"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
          />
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
          <Field.DatePicker
          disabled={isApproved}
            name="fields.commencementDate"
            label="Estimated Fit Out Commencement Date"
          />
          <Field.Text disabled={isApproved} name="CommencementComment" label="Comment" />

          <Field.DatePicker disabled={isApproved} name="fields.estimatedOpeningDate" label="Estimated Opening Date" />
          <Field.Text disabled={isApproved} name="fields.estimatedOpeningComment" label="Comment" />

          <Field.DatePicker disabled={isApproved} name="fields.leaseExpiryDate" label="Lease Expiry Date" />
          <Field.Text disabled={isApproved} name="fields.leaseExpiryComment" label="Comment" />

          <Field.DatePicker disabled={isApproved} name="fields.buildingOpeningDate" label="Building Opening Date" />
          <Field.Text disabled={isApproved} name="fields.buildingOpeningComment" label="Comment" />

          <Field.DatePicker disabled={isApproved} name="fields.handOverDate" label="Date of Handover" />
          <Field.Text disabled={isApproved} name="fields.handoverComment" label="Comment" />

          <Field.DatePicker disabled={isApproved} name="fields.conceptDesignDate" label="Concept Design Submission" />
          <Field.Text disabled={isApproved} name="fields.conceptDesignComment" label="Comment" />

          <Field.DatePicker disabled={isApproved} name="fields.detailedDesignDate" label="Detailed Design Submission" />
          <Field.Text disabled={isApproved} name="fields.detailedDesignComment" label="Comment" />
        </Box>
      </Stack>
    </Card>
  );

  const renderNotes = (
    <Card>
      <CardHeader title="NOTES" subheader="Lessee Terms and Conditions" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Editor editable={isApproved} name="Notes" sx={{ color: 'text.secondary', textAlign: 'justify' }}  />
      </Stack>
    </Card>
  );

  const renderNotificationToReleaseUnitDrawings = (
    <Card>
      <CardHeader
        title="NOTIFICATION TO RELEASE UNIT DRAWINGS"
        subheader="Leasing Admin, Approved Leasing"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text disabled={isApproved} name="fields.leasingAdminName" label="Leasing Admin" />
        <Field.DatePicker disabled={isApproved} name="fields.dateIssued" label="Date Issued" />
        <Field.Text disabled={isApproved} name="fields.approvedLeasingName" label="Approved - Leasing" />
      </Stack>
    </Card>
  );

  const renderNotifyKickOff = (
    <Card>
      <CardHeader
        title="NOTIFICATION TO PROCEED WITH KICK OFF"
        subheader="Tenant Coordination Team"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text disabled={isApproved} name="Fields.NotifiedBy" label="Notified By" />
        <Field.DatePicker disabled={isApproved} name="fields.dateContacted" label="Date Contacted" />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        <Signature />
        
        {!isApproved && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="outlined"
            loading={loadingSave.value && isSubmitting}
            onClick={handleSaveAsDraft}
            disabled={isApproved}
          >
            Save as draft
          </LoadingButton>
      )}
      {!isApproved && (
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentForm01 ? 'Submit' : 'Save changes'}
        </LoadingButton>
      )}
      {isApproved && (
        <LoadingButton
          size="large"
          variant="contained"
          color='primary'
          onClick={() => router.push("/forms/form01/GF09/edit/extract")}  
        >
          Extract
        </LoadingButton>

      )}
      </Stack>
    </Box>
  );

  return (
    <div id='form01'>
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {/* {renderTenancy} */}
        <FormInformation isApproved={isApproved} description='PROPOSAL TO LEASE FORM' />
        {renderContactDetails}
        {renderKeyDates}
        {renderNotes}
        {renderNotificationToReleaseUnitDrawings}
        {renderNotifyKickOff}
        {renderActions}
      </Stack>
    </Form>
    </div>
  );
}
