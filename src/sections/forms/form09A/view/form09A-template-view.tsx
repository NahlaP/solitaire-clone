'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  CardHeader,
  FormControl,
  FormControlLabel,
  FormGroup,
  Typography,
  Grid,
  Paper,
  Divider,
  Stack,
  TextField,
} from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export function Form09ATemplateView() {
  const downloadPDF = async () => {
    const page1 = document.getElementById('page1');

    if (!page1) {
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

      pdf.save('download.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate the PDF.');
    }
  };

  const renderFormTitle = (
    <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
      FORM 09A - SITE MOBILIZATION NOC NOTIFICATION
    </Typography>
  );

  const renderLease = (
    <Paper variant="outlined">
      <CardHeader
        title="TENANCY LOCATION"
        subheader="Development and Unit Information"
        sx={{
          bgcolor: '#ffff',
        }}
      />
      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold">Development</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Area (sqm)</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Number</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Floor</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Zone</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Category</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Sub-Category</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderNOC = (
    <Paper variant="outlined">
      <CardHeader
        title="NOC TO PROCEED"
        sx={{
          bgcolor: '#ffff',
        }}
      />
      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          For the Attention of: Landlord`s Representative - PM/FM/Mall Management
        </Typography>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          Dear Sir,
        </Typography>

        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          The tenant has appointed -Fitout Contractor Company Name- as the Main Contractor to
          undertake fit-out decoration works within the above mentioned tenant`s unit/ space.
        </Typography>

        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          Our team, Retail Design & Delivery Department has conducted due diligence to permit the
          tenant`s authorized contractors and personnel to mobilise.
        </Typography>

        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          Please find attached completed Pre-mobilization requirements FYI and reference.
        </Typography>

        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          Requesting for your Acknowledgement and NOC for tenant`s fit-out work to proceed.
        </Typography>

        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          Sincerely,
        </Typography>
      </Stack>
    </Paper>
  );

  return (
    <>
      {[
        {
          id: 'page1',
          content: (
            <>
              <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
              {renderFormTitle}
              {renderLease}
              {renderNOC}
            </>
          ),
        },
      ].map((page) => (
        <Box key={page.id} p={4} id={page.id}>
          <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
            <Stack spacing={{ xs: 3, md: 5 }}>{page.content}</Stack>
          </Paper>
        </Box>
      ))}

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
