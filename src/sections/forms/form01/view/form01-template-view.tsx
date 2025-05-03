'use client';
import React from 'react';
import { Box, CardHeader, Typography, Grid, Paper, Divider, Button, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import form01 from 'src/_mock/_units/GF-09/FORM01.json';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export function Form01TemplateView() {
  const formData = {
    development: form01.tenantDetails.shop,
    area: form01.unitDetails.area,
    unitNumber: form01.unitDetails.unitNumber,
    floor: form01.unitDetails.floor,
    zone: form01.unitDetails.zone,
    category: form01.unitDetails.category,
    subCategory: form01.unitDetails.subCategory,
    parentCompany: form01.tenantDetails.parentCompany,
    retailerGroup: form01.tenantDetails.retailerGroup,
    companyCode: '',
    shopName: form01.tenantDetails.shop,
    permittedUse: form01.fields.permittedUse,
    leasingContactName1: form01.tenantDetails.leasingContactName1,
    leasingContactDesignation1: form01.tenantDetails.leasingContactDesignation1,
    leasingContactNumber1: form01.tenantDetails.leasingContactNumber1,
    leasingContactEmail1: form01.tenantDetails.leasingContactEmail1,
    leasingContactName2: form01.tenantDetails.leasingContactName2,
    leasingContactDesignation2: form01.tenantDetails.leasingContactDesignation2,
    leasingContactNumber2: form01.tenantDetails.leasingContactNumber2,
    leasingContactEmail2: form01.tenantDetails.leasingContactEmail2,
    officeAddress: form01.tenantDetails.officeAddress,
    tenantContactsComments:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean gravida aliquet risus, sed aliquam turpis eleifend at. Pellentesque varius, risus dapibus dignissim fringilla, mi felis suscipit metus, ac ullamcorper dui sapien sed odio. Vivamus id cursus magna. Ut ut lectus ultricies tortor consequat pellentesque at eu ligula.',
    term: '',
    fitOutPeriod: 0,
    commencementDate: form01.fields.commencementDate,
    commencementComment: form01.fields.commencementComment,
    estimatedOpeningDate: form01.fields.estimatedOpeningDate,
    estimatedOpeningComment: form01.fields.estimatedOpeningComment,
    leaseExpiryDate: form01.fields.leaseExpiryDate,
    leaseExpiryComment: form01.fields.leaseExpiryComment,
    buildingOpeningDate: form01.fields.buildingOpeningDate,
    buildingOpeningComment: form01.fields.buildingOpeningComment,
    handOverDate: form01.fields.handOverDate,
    handoverComment: form01.fields.handoverComment,
    conceptDesignDate: form01.fields.conceptDesignDate,
    conceptDesignComment: form01.fields.conceptDesignComment,
    detailedDesignDate: form01.fields.detailedDesignDate,
    detailedDesignComment: form01.fields.detailedDesignComment,
    notes:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean gravida aliquet risus, sed aliquam turpis eleifend at. Pellentesque varius, risus dapibus dignissim fringilla, mi felis suscipit metus, ac ullamcorper dui sapien sed odio. Vivamus id cursus magna. Ut ut lectus ultricies tortor consequat pellentesque at eu ligula. Nulla tempus erat eget nunc feugiat, at egestas lorem mattis. Maecenas massa leo, interdum eu molestie id, pellentesque ut nisl. Pellentesque tempor metus vitae tellus efficitur placerat. Donec consequat, libero eu dapibus posuere, turpis erat ultrices ante, eget imperdiet leo nunc at mauris. Ut molestie eros quis felis lacinia, vel vulputate eros luctus. Mauris sodales vestibulum convallis.',
    leasingAdminName: form01.fields.leasingAdminName,
    approvedLeasingName: form01.fields.approvedLeasingName,
    dateIssued: form01.fields.dateIssued,
    notifiedBy: '',
    dateContacted: '',
  };

  const downloadPDF = async () => {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');

    if (!page1 || !page2) {
      toast.error('Unable to find one or more sections to generate the PDF.');
      return;
    }

    try {
      const pdf = new jsPDF('p', 'mm', 'a4');

      const renderPageToPDF = async (element: HTMLElement, isFirstPage: boolean) => {
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgProps = {
          width: canvas.width,
          height: canvas.height,
        };
        const imgHeightInPDF = (imgProps.height * pdfWidth) / imgProps.width;

        if (!isFirstPage) pdf.addPage();

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeightInPDF);
      };

      await renderPageToPDF(page1, true);
      await renderPageToPDF(page2, false);

      pdf.save('download.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate the PDF.');
    }
  };

  const renderFormTitle = (
    <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
      FORM 01 - PROPOSAL TO LEASE FORM
    </Typography>
  );

  const renderLease = (
    <Paper variant="outlined">
      <CardHeader title="TENANCY LOCATION" subheader="Development and Unit Information" />

      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid item xs={12} sm={6} sx={{ mb: 2 }}>
          <Typography fontWeight="bold">Development</Typography>
          <Typography>{formData.development}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Area (sqm)</Typography>
            <Typography>{formData.area}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Number</Typography>
            <Typography>{formData.unitNumber}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Floor</Typography>
            <Typography>{formData.floor}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Zone</Typography>
            <Typography>{formData.zone}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Category</Typography>
            <Typography>{formData.category}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Sub-Category</Typography>
            <Typography>{formData.subCategory}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderContactDetails = (
    <Paper variant="outlined">
      <CardHeader title="TENANT CONTACT DETAILS" subheader="Leasing and Tenant Contact Details" />

      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid item xs={12} sm={6} sx={{ mb: 2 }}>
          <Typography fontWeight="bold">Parent Company/ Group</Typography>
          <Typography>{formData.parentCompany}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Proposed Tenant's Company Name</Typography>
            <Typography>{formData.retailerGroup}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Company Code</Typography>
            <Typography>{formData.companyCode}</Typography>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Proposed Shop/ Trade Name
          </Typography>
          <Typography>{formData.shopName}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Permitted Use
          </Typography>
          <Typography>{formData.permittedUse}</Typography>
        </Grid>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Leasing Contact Person</Typography>
            <Typography>{formData.leasingContactName1}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography>{formData.leasingContactDesignation1}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Telephone/ Mobile Number</Typography>
            <Typography>{formData.leasingContactNumber1}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography>{formData.leasingContactEmail1}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Leasing Contact Person</Typography>
            <Typography>{formData.leasingContactName2}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography>{formData.leasingContactDesignation2}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Telephone/ Mobile Number</Typography>
            <Typography>{formData.leasingContactNumber2}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography>{formData.leasingContactEmail2}</Typography>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Office Address
          </Typography>
          <Typography>{formData.officeAddress}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Comments
          </Typography>
          <Typography sx={{ textAlign: 'justify' }}>{formData.tenantContactsComments}</Typography>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderKeyDates = (
    <Paper variant="outlined">
      <CardHeader
        title="KEY DATES AS PER OFFER LETTER"
        subheader="Design, Handover and Fit Out Dates"
      />

      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Term</Typography>
            <Typography>{formData.term}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Fit Out Period (Days)</Typography>
            <Typography>{formData.fitOutPeriod}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Estimated Fit Out Commencement Date</Typography>
            <Typography>{formData.commencementDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.commencementComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Estimated Opening Date</Typography>
            <Typography>{formData.estimatedOpeningDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.estimatedOpeningComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Lease Expiry Date</Typography>
            <Typography>{formData.leaseExpiryDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.leaseExpiryComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Building Opening Date</Typography>
            <Typography>{formData.buildingOpeningDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.buildingOpeningComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date of Handover</Typography>
            <Typography>{formData.handOverDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.handoverComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Concept Design Submission</Typography>
            <Typography>{formData.conceptDesignDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.conceptDesignComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Detailed Design Submission</Typography>
            <Typography>{formData.detailedDesignDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.detailedDesignComment}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderNotes = (
    <Paper variant="outlined">
      <CardHeader title="NOTES" subheader="Lessee Terms and Conditions" />

      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography sx={{ textAlign: 'justify' }}>{formData.notes}</Typography>
      </Stack>
    </Paper>
  );

  const renderNotifToReleaseUnitDrawings = (
    <Paper variant="outlined">
      <CardHeader
        title="NOTIFICATION TO RELEASE UNIT DRAWINGS"
        subheader="Leasing Admin, Approved Leasing"
      />

      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Leasing Admin
            </Typography>
            <Typography>{formData.leasingAdminName}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Approved-Leasing
            </Typography>
            <Typography>{formData.approvedLeasingName}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date Issued</Typography>
            <Typography>{formData.dateIssued}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderNotifToProceedWithKickoff = (
    <Paper variant="outlined">
      <CardHeader
        title="NOTIFICATION TO PROCEED WITH KICK OFF"
        subheader="Tenant Coordination Team"
      />

      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Notified by
            </Typography>
            <Typography>{formData.notifiedBy}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date Contacted</Typography>
            <Typography>{formData.dateContacted}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  return (
    <>
      {/* Page 1 */}
      <Box p={4} id="page1">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderFormTitle}
            {renderLease}
            {renderContactDetails}
            {renderKeyDates}
          </Stack>
        </Paper>
      </Box>

      {/* Page 2 */}
      <Box p={4} id="page2">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderNotes}
            {renderNotifToReleaseUnitDrawings}
            {renderNotifToProceedWithKickoff}
          </Stack>
        </Paper>
      </Box>

      <Button
        variant="contained"
        size="large"
        color="primary"
        fullWidth={false}
        sx={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          zIndex: 1000,
        }}
        onClick={downloadPDF}
      >
        Download PDF
      </Button>
    </>
  );
}
