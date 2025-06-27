'use client';

import React from 'react';
import { Box, Button, CardHeader, Typography, Grid, Paper, Divider, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import form02 from 'src/_mock/_units/GF-09/FORM02.json';
import SignatureSection from '../../extraction/signature-section';

export function Form02TemplateView() {
  const formData = {
    development: form02.tenantDetails.shop,
    area: form02.unitDetails.area,
    unitNumber: form02.unitDetails.unitNumber,
    floor: form02.unitDetails.floor,
    zone: form02.unitDetails.zone,
    category: form02.unitDetails.category,
    subCategory: form02.unitDetails.subCategory,
    tarName: form02.fields.tarName,
    tarDesignation: form02.fields.tarDesignation,
    tarContactNo: form02.fields.tarContactNo,
    tarEmail: form02.fields.tarEmail,
    designerName: form02.fields.designerName,
    designerContactNo: form02.fields.designerContactNo,
    designerEmail: form02.fields.designerEmail,
    designerCompany: form02.fields.designerCompany,
    designerAddress: form02.fields.designerAddress,
    designerWebsite: form02.fields.designerWebsite,
    contractorName: form02.fields.contractorName,
    contractorContactNo: form02.fields.contractorContactNo,
    contractorEmail: form02.fields.contractorEmail,
    contractorCompany: form02.fields.contractorCompany,
    contractorAddress: form02.fields.contractorAddress,
    contractorWebsite: form02.fields.contractorWebsite,
  };

  const downloadPDF = async () => {
    const element = document.getElementById('form02');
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

  const renderFormTitle = (
    <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
      FORM 02 - TAR, DESIGNER & CONTRACTOR APPOINTMENT APPROVAL
    </Typography>
  );

  const renderLease = (
    <Paper variant="outlined">
      <CardHeader title="TENANCY LOCATION" subheader="Development and Unit Information" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid item xs={12} sm={6}>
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

  const tar = (
    <Paper variant="outlined">
      <CardHeader title="TAR" subheader="Contact Details" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Name</Typography>
            <Typography>{formData.tarName}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography>{formData.tarDesignation}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Contact Number</Typography>
            <Typography>{formData.tarContactNo}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography>{formData.tarEmail}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const designer = (
    <Paper variant="outlined">
      <CardHeader title="DESIGNER" subheader="Contact Details" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Name</Typography>
            <Typography>{formData.designerName}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Company</Typography>
            <Typography>{formData.designerCompany}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Contact Number</Typography>
            <Typography>{formData.designerContactNo}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Address</Typography>
            <Typography>{formData.designerAddress}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography>{formData.designerEmail}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">website</Typography>
            <Typography>{formData.designerWebsite}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const contractor = (
    <Paper variant="outlined">
      <CardHeader title="CONTRACTOR" subheader="Contact Details" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Name</Typography>
            <Typography>{formData.contractorName}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Company</Typography>
            <Typography>{formData.contractorCompany}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Contact Number</Typography>
            <Typography>{formData.contractorContactNo}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Address</Typography>
            <Typography>{formData.contractorAddress}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography>{formData.contractorEmail}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">website</Typography>
            <Typography>{formData.contractorWebsite}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const tenantResponsibility = (
    <Paper variant="outlined">
      <CardHeader title="TENANT RESPONSIBILITY STATEMENT" subheader="Tenant Responsibility" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography sx={{ color: 'text.secondary', textAlign: 'justify' }}>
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
    </Paper>
  );

  return (
    <>
      <Box p={4} id="form02">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderFormTitle}
            {renderLease}
            {tar}
            {designer}
            {contractor}
            {tenantResponsibility}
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
