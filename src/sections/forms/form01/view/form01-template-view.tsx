'use client';
import React from 'react';
import { Box, CardHeader, Typography, Grid, Paper, Divider, Button, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import form01 from 'src/_mock/_units/GF-09/FORM01.json';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { IPostPtlf } from 'src/types/ptlf';

type Props = {
  formData?: IPostPtlf;
};

export function Form01TemplateView({ formData }: Props) {
  if (!formData) {
    return null;
  }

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
          <Typography>{formData.shopName}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Area (sqm)</Typography>
            <Typography>{formData.unitNumber}</Typography>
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
            <Typography>{formData.categoryName}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Sub-Category</Typography>
            <Typography>{formData.subcategoryName}</Typography>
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
          <Typography>{formData.parentCompanyName}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Company</Typography>
            <Typography>{formData.companyName}</Typography>
          </Grid>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold">Permitted Use</Typography>
          <Typography>{formData.formFields?.permittedUse}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Leasing Contact Person</Typography>
            <Typography>{formData.formFields?.contactPerson1}</Typography>
          </Grid>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold">Comments</Typography>
          <Typography sx={{ textAlign: 'justify' }}>
            {formData.formFields?.tenantComments}
          </Typography>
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
            <Typography>{formData.formFields?.Term}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Fit Out Period (Days)</Typography>
            <Typography>{formData.formFields?.fitOutPeriodDays}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Estimated Fit Out Commencement Date</Typography>
            <Typography>{formData.formFields?.commencementDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.formFields?.commencementComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Estimated Opening Date</Typography>
            <Typography>{formData.formFields?.estimatedOpeningDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.formFields?.estimatedOpeningComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Lease Expiry Date</Typography>
            <Typography>{formData.formFields?.leaseExpiryDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.formFields?.leaseExpiryComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Building Opening Date</Typography>
            <Typography>{formData.formFields?.buildingOpeningDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.formFields?.buildingOpeningComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date of Handover</Typography>
            <Typography>{formData.formFields?.handOverDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.formFields?.handoverComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Concept Design Submission</Typography>
            <Typography>{formData.formFields?.conceptDesignDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.formFields?.conceptDesignComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Detailed Design Submission</Typography>
            <Typography>{formData.formFields?.detailedDesignDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.formFields?.detailedDesignComment}</Typography>
          </Grid>
        </Grid>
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
            <Typography>{formData.formFields?.leasingAdminName}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Approved-Leasing
            </Typography>
            <Typography>{formData.formFields?.approvedLeasingName}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date Issued</Typography>
            <Typography>{formData.formFields?.dateIssued}</Typography>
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
            <Typography>{formData.formFields?.notifiedBy}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date Contacted</Typography>
            <Typography>{formData.formFields?.dateContacted}</Typography>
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
