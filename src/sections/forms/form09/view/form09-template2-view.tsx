'use client';
import React from 'react';
import { Box, CardHeader, Typography, Grid, Paper, Divider, Button, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { IForm09 } from 'src/types/forms/form09';

export function Form09Template2View({ data }: { data: IForm09 }) {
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

  const renderHeader = (
    <Box sx={{ mb: 4, textAlign: 'center' }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        FORM 09 - PRE-MOBILIZATION REQUIREMENTS LIST
      </Typography>
    </Box>
  );

  const renderLease = (
    <Paper variant="outlined" sx={{ p: 3 }}>
      <Box>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          TENANCY LOCATION
        </Typography>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Development and Unit Information
        </Typography>
        <Divider sx={{ my: 2 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Shop Name
            </Typography>
            <Typography>{data.shopName}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Unit Number
            </Typography>
            <Typography>{data.unitNumber}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Unit Floor
            </Typography>
            <Typography>{data.floor}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Unit Zone
            </Typography>
            <Typography>{data.zone}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Unit Category
            </Typography>
            <Typography>{data.categoryName}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Sub-Category
            </Typography>
            <Typography>{data.subcategoryName}</Typography>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );

  const renderMilestone1 = (
    <Paper variant="outlined" sx={{ p: 3 }}>
      <Box>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          TENANCY LOCATION
        </Typography>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Development and Unit Information
        </Typography>
        <Divider sx={{ my: 2 }} />
      </Box>
    </Paper>
  );

  const renderKeyDates = <Paper variant="outlined" sx={{ p: 3 }}></Paper>;

  const renderNotificationToReleaseUnitDrawings = <Paper variant="outlined" sx={{ p: 3 }}></Paper>;

  const renderNotifToProceedWithKickoff = <Paper variant="outlined" sx={{ p: 3 }}></Paper>;

  return (
    <>
      <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }} id="page1">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 2 }} disableLink />
          {renderHeader}

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {/* Section 1: Tenancy Location */}
            {renderLease}
          </Box>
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
