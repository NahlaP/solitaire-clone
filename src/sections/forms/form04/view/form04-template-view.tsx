// @ts-nocheck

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

import { type IForm04 } from 'src/types/forms/form04';
import SignatureSection from '../../extraction/signature-section';

type Props = {
  formData: IForm04;
};

export function Form04TemplateView({ formData: formDataProp }: Props) {
  const formData = {
    development: formDataProp.tenantDetails.shop,
    area: formDataProp.unitDetails.area,
    unitNumber: formDataProp.unitDetails.unitNumber,
    floor: formDataProp.unitDetails.floor,
    zone: formDataProp.unitDetails.zone,
    category: formDataProp.unitDetails.categoryName,
    subCategory: formDataProp.unitDetails.subcategoryName,
    checklist1: formDataProp.formFields.checklist1,
    checklist2: formDataProp.formFields.checklist2,
    checklist3: formDataProp.formFields.checklist3,
    checklist4: formDataProp.formFields.checklist4,
    checklist5: formDataProp.formFields.checklist5,
    checklist6: formDataProp.formFields.checklist6,
    checklist7: formDataProp.formFields.checklist7,
    checklist8: formDataProp.formFields.checklist8,
    checklist9: formDataProp.formFields.checklist9,
    others: formDataProp.formFields.others,
    checklist10: formDataProp.formFields.checklist10,
    checklist11: formDataProp.formFields.checklist11,
    checklist12: formDataProp.formFields.checklist12,
    checklist13: formDataProp.formFields.checklist13,
    checklist14: formDataProp.formFields.checklist14,
    checklist15: formDataProp.formFields.checklist15,
    checklist16: formDataProp.formFields.checklist16,
    checklist17: formDataProp.formFields.checklist17,
    checklist18: formDataProp.formFields.checklist18,
    rddComments: formDataProp.formFields.rddComments,
    tarApprovalDate: formDataProp.formFields.tarApprovalDate,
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
      FORM 04 - CONCEPT DESIGN SUBMISSION LIST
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

  const renderSubmittalChecklist1 = (
    <Paper variant="outlined">
      <CardHeader title="SUBMITTAL CHECKLIST" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          Conditions:
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          1. Minimum requirements as indicated by an asterisk (*) for a submission to be accepted as
          per Lease.
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          2. All changes on revised submission to be highlighted.
        </Typography>

        <Divider />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Standard Format Required
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist1} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist2} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "All Drawings are fully dimensioned (metric)"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist3} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "All Drawings are fully referenced in English"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist4} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Line shops and restaurants use: 1/50 scale"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist5} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Anchors and mini-majors : 1/100 scale"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist6} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Materials are clearly referenced on drawings"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist7} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Names of materials manufactures to be included"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist8} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Photos of actual materials sample to be included"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist9} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Others - please indicate here:"
                </Typography>
              }
              disabled
            />
            <TextField value={formData.others} multiline rows={4} disabled />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderSubmittalChecklist2 = (
    <Paper variant="outlined">
      <Stack spacing={3} sx={{ p: 3 }}>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist10} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Furniture layout plan with merchandising & services*"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist11} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Flooring Plan*"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist12} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Reflected Ceiling Plan with lighting and AC Diffuser layout*"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist13} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Interior section elevation (at least 2)*"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist14} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Shopfront elevation with SIGNAGE*"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist15} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Shopfront section (at least 1 through entrance and 1 through window display)*"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist16} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "Photos of previous shops or anything that helps explain the concept*"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist17} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "3D rendered perspective of Shopfront with Signage minimum 3 views*"
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist18} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  "3D Interior rendered perspectives with minimum 3 views*"
                </Typography>
              }
              disabled
            />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderConfirmation = (
    <Paper variant="outlined">
      <CardHeader title="SUBMITTED BY" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Tenant Authorized Representative(TAR)
            </Typography>
            <Typography>{formDataProp.TARName || 'Nashwa Hijazi'}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Designation
            </Typography>
            <Typography>{formDataProp.TARDesignation || ''}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.tarApprovalDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderRDDComments = (
    <Paper variant="outlined">
      <CardHeader title="RDD COMMENTS/ REVIEW STATUS" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <TextField value={formData.rddComments} multiline rows={4} disabled />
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
            {renderSubmittalChecklist1}
          </Stack>
        </Paper>
      </Box>

      {/* Page 2 */}
      <Box p={4} id="page2">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderSubmittalChecklist2}
            {renderConfirmation}
            {renderRDDComments}
            <SignatureSection signatures={formDataProp.signatures || []} />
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
