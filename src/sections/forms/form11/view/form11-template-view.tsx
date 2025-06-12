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

export function Form11TemplateView() {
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
      FORM 11 - MEP 1ST FIX CEILING CLOSURE INSPECTION REPORT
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

  // const renderChecklist = ();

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
