'use client';
import React from 'react';
import { Box, CardHeader, Typography, Grid, Paper, Divider, Button, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import form01 from 'src/_mock/_units/GF-09/FORM01.json';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { IForm01 } from 'src/types/forms/form01';
import { IPostPtlf, PostPtlfSchemaType } from 'src/types/ptlf';

export function Form01TemplateView({
  data
}:{
  data: IPostPtlf
}) {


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
          <Typography>{data.shopName}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Area (sqm)</Typography>
            <Typography>{""}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Number</Typography>
            <Typography>{data.unitNumber}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Floor</Typography>
            <Typography>{data.floor}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Zone</Typography>
            <Typography>{data.zone}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Category</Typography>
            <Typography>{data.categoryName}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Sub-Category</Typography>
            <Typography>{data.subcategoryName}</Typography>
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
          <Typography>{data.parentCompanyName}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Proposed Tenant's Company Name</Typography>
            <Typography>{data.companyName}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            {/* <Typography fontWeight="bold">Company Code</Typography> */}
            {/* CLAIF  */}
            <Typography></Typography>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Proposed Shop/ Trade Name
          </Typography>
          <Typography>{data.shopName}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Permitted Use
          </Typography>
          <Typography>{data.formFields.permittedUse}</Typography>
        </Grid>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Leasing Contact Person</Typography>
            <Typography>{data.formFields.leasingAdminName}</Typography>
          </Grid>
          {/* <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography>{data.d}</Typography>
          </Grid> */}
          {/* <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Telephone/ Mobile Number</Typography>
            <Typography>{data.leasingContactNumber1}</Typography>
          </Grid> */}
          {/* <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography>{data.leasingContactEmail1}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Leasing Contact Person</Typography>
            <Typography>{data.leasingContactName2}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography>{data.leasingContactDesignation2}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Telephone/ Mobile Number</Typography>
            <Typography>{data.leasingContactNumber2}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography>{data.leasingContactEmail2}</Typography>
          </Grid> */}
        </Grid>
        {/* <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Office Address
          </Typography>
          <Typography>{data.officeAddress}</Typography>
        </Grid> */}
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Comments
          </Typography>
          <Typography sx={{ textAlign: 'justify' }}>{data.formFields.commencementComment}</Typography>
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
            <Typography>{data.formFields.Term}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Fit Out Period (Days)</Typography>
            <Typography>{data.formFields.fitOutPeriodDays}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Estimated Fit Out Commencement Date</Typography>
            <Typography>{data.formFields.commencementDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{data.formFields.commencementComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Estimated Opening Date</Typography>
            <Typography>{data.formFields.estimatedOpeningDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{data.formFields.estimatedOpeningComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Lease Expiry Date</Typography>
            <Typography>{data.formFields.leaseExpiryDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{data.formFields.leaseExpiryComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Building Opening Date</Typography>
            <Typography>{data.formFields.buildingOpeningDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{data.formFields.buildingOpeningComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date of Handover</Typography>
            <Typography>{data.formFields.handOverDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{data.formFields.handoverComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Concept Design Submission</Typography>
            <Typography>{data.formFields.conceptDesignDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{data.formFields.conceptDesignDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Detailed Design Submission</Typography>
            <Typography>{data.formFields.detailedDesignDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderNotes = (
    <></>
    // <Paper variant="outlined">
    //   <CardHeader title="NOTES" subheader="Lessee Terms and Conditions" />

    //   <Divider sx={{ mt: 2 }} />

    //   <Stack spacing={3} sx={{ p: 3 }}>
    //     <Typography sx={{ textAlign: 'justify' }}>{data.notes}</Typography>
    //   </Stack>
    // </Paper>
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
            <Typography fontWeight="bold">
              Leasing Admin
            </Typography>
            <Typography>{data.formFields.leasingAdminName}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">
              Approved-Leasing
            </Typography>
            <Typography>{data.formFields.approvedLeasingName}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date Issued</Typography>
            <Typography>{data.formFields.dateIssued}</Typography>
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
            <Typography fontWeight="bold" sx={{ }}>
              Notified by
            </Typography>
            <Typography>{data.formFields.notifiedBy}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date Contacted</Typography>
            <Typography>{data.formFields.dateContacted}</Typography>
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
