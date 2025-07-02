import { toast } from 'sonner';
import { useEffect, useMemo } from 'react';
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
import { MenuItem, Typography } from '@mui/material';
import FormInformation from '../shared/FormInformation';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Signature from 'src/components/signature/signature';
import { IPostPtlf, PostPtlfSchema } from 'src/types/ptlf';
import awsAxios from 'src/utils/aws-axios';
import { IUnit, UNITAPI } from 'src/types/official/unit';
import { t } from 'i18next';
import { useCategoryStore } from 'src/store/useCategories';
import { useCompaniesStore } from 'src/store/useCompanies';
import { getFormInformation } from 'src/lib/api';
import { IFormKOMInvite } from 'src/types/forms/formKOM-invite';

type Props = {
  currentForm01?: IPostPtlf;
  unitId: string;
};

export default function Form01NewEditForm({ unitId, currentForm01 }: Props) {
  const router = useRouter();

  const loadingSave = useBoolean();

  const loadingSend = useBoolean();

  const { categories } = useCategoryStore();

  const { companies } = useCompaniesStore();

  const defaultValues = useMemo<IPostPtlf | undefined>(
    () => (currentForm01 ? currentForm01 : undefined),
    [currentForm01]
  );

  const isApproved = defaultValues?.statusId === 2;

  const methods = useForm({
    resolver: zodResolver(PostPtlfSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  // check if kom invite has been sent
  useEffect(() => {
    if (currentForm01) {
      getFormInformation(unitId, 3).then((data) => {
        if (data) {
          const formKOMInvite = data as IFormKOMInvite;

          setValue('formFields.notifiedBy', formKOMInvite.createdByName || '');
          setValue('formFields.dateContacted', formKOMInvite.formFields.meetingTime || '');
        }
      });
    }
  }, []);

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
        subheader={<Box>Development and Unit Information</Box>}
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
            placeholder="Select Category"
            name="unitDetails.category"
            label="Unit Category"
            disabled={isApproved}
          >
            {['F&B', 'Line Shop', 'Anchor'].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Field.Select>
          <Field.Text disabled={isApproved} name="unitDetails.subCategory" label="Sub-Category" />
        </Box>

        <Field.Text
          disabled={isApproved}
          name="fields.areaComment"
          label="Area / Comment"
          multiline
          rows={4}
        />
      </Stack>
    </Card>
  );

  // const renderContactDetails = (
  //   <Card>
  //     <CardHeader
  //       title="TENANT CONTACT DETAILS"
  //       subheader="Leasing and Tenant Contact Details"
  //       sx={{ mb: 3 }}
  //     />
  //     <Divider />

  //     <Stack spacing={3} sx={{ p: 3 }}>
  //       <Field.Text disabled={isApproved} name="tenantDetails.retailerGroup" label="Parent Company/ Group" />

  //       <Box
  //         columnGap={2}
  //         rowGap={3}
  //         display="grid"
  //         gridTemplateColumns={{
  //           xs: 'repeat(1, 1fr)',
  //           md: 'repeat(2, 1fr)',
  //         }}
  //       >
  //         <Field.Text disabled={isApproved} name="tenantDetails.parentCompany" label="Proposed Tenant's Company Name" />
  //         <Field.Text disabled={isApproved} name="CompanyCode" label="Company Code" />
  //       </Box>

  //       <Field.Text disabled={isApproved} name="tenantDetails.shop" label="Proposed Shop / Trade Name" />
  //       <Field.Text disabled={isApproved} name="fields.permittedUse" label="Permitted Use" multiline rows={4} />

  //       <Box
  //         columnGap={2}
  //         rowGap={3}
  //         display="grid"
  //         gridTemplateColumns={{
  //           xs: 'repeat(1, 1fr)',
  //           md: 'repeat(2, 1fr)',
  //         }}
  //       >
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactName1" label="Leasing Contact Person" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactDesignation1" label="Designation" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactNumber1" label="Telephone / Mobile Number" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactEmail1" label="Email" />
  //       </Box>

  //       <Box
  //         columnGap={2}
  //         rowGap={3}
  //         display="grid"
  //         gridTemplateColumns={{
  //           xs: 'repeat(1, 1fr)',
  //           md: 'repeat(2, 1fr)',
  //         }}
  //       >
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactName2" label="Leasing Contact Person" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactDesignation2" label="Designation" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactNumber2" label="Telephone / Mobile Number" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactEmail2" label="Email" />
  //       </Box>

  //       <Field.Text disabled={isApproved} name="tenantDetails.officeAddress" label="Office Address" multiline rows={4} />
  //       <Field.Text disabled={isApproved} name="tenantDetails.contactComments" label="Comments" multiline rows={4} />
  //     </Stack>
  //   </Card>
  // );

  const renderContactDetails = (
    <Card>
      <CardHeader
        title="TENANT CONTACT DETAILS"
        subheader="Leasing and Tenant Contact Details"
        sx={{ mb: 3 }}
      />
      {/* <Divider /> */}

      <Stack spacing={3} sx={{ p: 3 }}>
        {/* <Field.Text name="tenantDetails.retailerGroup" label="Parent Company/ Group" />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="tenantDetails.parentCompany" label="Proposed Tenant's Company Name" />
          <Field.Text name="CompanyCode" label="Company Code" />
        </Box>

        <Field.Text name="tenantDetails.shop" label="Proposed Shop / Trade Name" /> */}
        <Field.Select
          name="parentCompanyId"
          label="Parent Company/ Group"
          placeholder="Select Parent Company"
          disabled={isApproved}
        >
          {companies
            .filter((item) => item.isParentCompany)
            .map((company) => (
              <MenuItem key={company.id} value={company.id}>
                {company.name}
              </MenuItem>
            ))}
        </Field.Select>

        <Field.Select
          name="companyId"
          label="Company"
          placeholder="Select Parent Company"
          disabled={isApproved}
          // onChange={setCompanyName}
        >
          {companies
            .filter((item) => !item.isParentCompany)
            .map((company) => (
              <MenuItem key={company.id} value={company.id}>
                {company.name}
              </MenuItem>
            ))}
        </Field.Select>

        <Field.Text
          name="formFields.permittedUse"
          label="Permitted Use"
          multiline
          rows={4}
          disabled={isApproved}
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(1, 1fr)',
          }}
        >
          <Field.Text
            name="formFields.contactPerson1"
            label="Leasing Contact Person"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.contactPersons1Designation"
            label="Designation"
            disabled={isApproved}
          />
          <Field.Text name="formFields.contactPersons1Email" label="Email" disabled={isApproved} />
          <Field.Text
            name="formFields.contactPersons1Number"
            label="Telephone / Mobile Number"
            disabled={isApproved}
          />
        </Box>

        {/* <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="tenantDetails.leasingContactName2" label="Leasing Contact Person" />
          <Field.Text name="tenantDetails.leasingContactDesignation2" label="Designation" />
          <Field.Text name="tenantDetails.leasingContactNumber2" label="Telephone / Mobile Number" />
          <Field.Text name="tenantDetails.leasingContactEmail2" label="Email" />
        </Box> */}

        {/* <Field.Text name="tenantDetails.officeAddress" label="Office Address" multiline rows={4} /> */}
        <Field.Text
          name="tenantDetails.contactComments"
          label="Comments"
          multiline
          rows={4}
          disabled={isApproved}
        />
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
          <Field.Text name="formFields.Term" type="number" label="Term" disabled={isApproved} />
          <Field.Text
            name="formFields.fitOutPeriodDays"
            label="Fit Out Period (Days)"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled={isApproved}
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
            name="formFields.commencementDate"
            label="Estimated Fit Out Commencement Date"
          />
          <Field.Text name="CommencementComment" label="Comment" disabled={isApproved} />

          <Field.DatePicker
            name="formFields.estimatedOpeningDate"
            label="Estimated Opening Date"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.estimatedOpeningComment"
            label="Comment"
            disabled={isApproved}
          />

          <Field.DatePicker
            name="formFields.leaseExpiryDate"
            label="Lease Expiry Date"
            disabled={isApproved}
          />
          <Field.Text name="formFields.leaseExpiryComment" label="Comment" disabled={isApproved} />

          <Field.DatePicker
            name="formFields.buildingOpeningDate"
            label="Building Opening Date"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.buildingOpeningComment"
            label="Comment"
            disabled={isApproved}
          />

          <Field.DatePicker
            name="formFields.handOverDate"
            label="Date of Handover"
            disabled={isApproved}
          />
          <Field.Text name="formFields.handoverComment" label="Comment" disabled={isApproved} />

          <Field.DatePicker
            name="formFields.conceptDesignDate"
            label="Concept Design Submission"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.conceptDesignComment"
            label="Comment"
            disabled={isApproved}
          />

          <Field.DatePicker
            name="formFields.detailedDesignDate"
            label="Detailed Design Submission"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.detailedDesignComment"
            label="Comment"
            disabled={isApproved}
          />
        </Box>
        <Field.DatePicker
          name="estimatedTradeDate"
          label="Estimated Trade Date"
          disabled={isApproved}
        />
      </Stack>
    </Card>
  );

  // const renderNotes = (
  //   <Card>
  //     <CardHeader title="NOTES" subheader="Lessee Terms and Conditions" sx={{ mb: 3 }} />
  //     <Divider />

  //     <Stack spacing={3} sx={{ p: 3 }}>
  //       <Field.Editor editable={isApproved} name="Notes" sx={{ color: 'text.secondary', textAlign: 'justify' }}  />
  //     </Stack>
  //   </Card>
  // );

  const renderNotificationToReleaseUnitDrawings = (
    <Card>
      <CardHeader
        title="NOTIFICATION TO RELEASE UNIT DRAWINGS"
        subheader="Leasing Admin, Approved Leasing"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          name="formFields.leasingAdminName"
          label="Leasing Admin"
          disabled={isApproved}
        />
        <Field.DatePicker name="formFields.dateIssued" label="Date Issued" disabled={isApproved} />
        <Field.Text
          name="formFields.approvedLeasingName"
          label="Approved - Leasing"
          disabled={isApproved}
        />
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

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          name="formFields.notifiedBy"
          label="Notified By"
          disabled={isApproved}
          key={Math.random().toString()}
        />
        <Field.DatePicker
          name="formFields.dateContacted"
          label="Date Contacted"
          disabled={isApproved}
        />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        {/* <Signature /> */}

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
          <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
            disabled={isApproved}
          >
            {!currentForm01 ? 'Submit' : 'Save changes'}
          </LoadingButton>
        )}
        {isApproved && (
          <LoadingButton
            size="large"
            variant="contained"
            onClick={() => router.push(`/forms/form01/${unitId}/edit/extract`)}
          >
            Extract
          </LoadingButton>
        )}
      </Stack>
    </Box>
  );

  return (
    <div id="form01">
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          {/* {renderTenancy} */}
          <FormInformation
            nonPtlf
            isApproved={isApproved}
            description="PROPOSAL TO LEASE FORM"
            categoryList={categories}
          />
          {renderContactDetails}
          {renderKeyDates}
          {renderNotificationToReleaseUnitDrawings}
          {renderNotifyKickOff}
          {renderActions}
        </Stack>
      </Form>
    </div>
  );
}
