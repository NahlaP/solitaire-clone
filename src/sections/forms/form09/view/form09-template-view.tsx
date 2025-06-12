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

export function Form09TemplateView() {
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
      FORM 09 - UNIT HANDOVER CHECKLIST RECORD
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
          <Typography>Test Data</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Area (sqm)</Typography>
            <Typography>Test Data</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Number</Typography>
            <Typography>Test Data</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Floor</Typography>
            <Typography>Test Data</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Zone</Typography>
            <Typography>Test Data</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Category</Typography>
            <Typography>Test Data</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Sub-Category</Typography>
            <Typography>Test Data</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderPMRChecklist = (
    <Paper variant="outlined">
      <CardHeader
        title="PRE-MOBILIZATION REQUIREMENT CHECKLIST"
        subheader="Site Mobilization NOC will be issued only upon completion of the above list of requirements"
        sx={{
          bgcolor: '#ffff',
        }}
      />
      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <FormControlLabel
          control={<Checkbox disabled />}
          label={
            <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
              Design Approval
            </Typography>
          }
        />
        <TextField multiline rows={1} disabled />

        <FormControlLabel
          control={<Checkbox disabled />}
          label={
            <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
              Undated Fit-out Security cheque SAR 25K (Line units) / SAR 35K (FB & Units with WD)
              SAR 50K (Anchor) issued by Main Contractor in the name of AL MARQAB INVESTMENT COMPANY
            </Typography>
          }
        />
        <TextField multiline rows={1} disabled />

        <FormControlLabel
          control={<Checkbox disabled />}
          label={
            <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
              Contractor`s All Risks Insurance with 5M TPL and Workmen`s compensation Certificate
              Copy
            </Typography>
          }
        />
        <TextField multiline rows={1} disabled />

        <FormControlLabel
          control={<Checkbox disabled />}
          label={
            <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
              Temporary Power and Water connection Fees (if applicable)
            </Typography>
          }
        />
        <TextField multiline rows={1} disabled />

        <FormControlLabel
          control={<Checkbox disabled />}
          label={
            <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
              Fit-out Work Method Statement and Risks Assessment - MSRA (full scope)
            </Typography>
          }
        />
        <TextField multiline rows={1} disabled />

        <FormControlLabel
          control={<Checkbox disabled />}
          label={
            <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
              HSE Safety Induction Certificate
            </Typography>
          }
        />
        <TextField multiline rows={1} disabled />

        <FormControlLabel
          control={<Checkbox disabled />}
          label={
            <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
              Program of Works
            </Typography>
          }
        />
        <TextField multiline rows={1} disabled />

        <FormControlLabel
          control={<Checkbox disabled />}
          label={
            <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
              Municipality/Civil Defense Approved Drawings (Submission Reference No./Proof of
              Application)
            </Typography>
          }
        />
        <TextField multiline rows={1} disabled />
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
              {renderPMRChecklist}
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
