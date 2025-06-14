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

import form07 from 'src/_mock/_units/GF-09/FORM07.json';
import { RDD_VALUE, TAR_DESIGNATION, TAR_VALUE } from '@units/GF-09/default';

export function Form07TemplateView() {
  const formData = {
    development: form07.tenantDetails.shop,
    area: form07.unitDetails.area,
    unitNumber: form07.unitDetails.unitNumber,
    floor: form07.unitDetails.floor,
    zone: form07.unitDetails.zone,
    category: form07.unitDetails.category,
    subCategory: form07.unitDetails.subCategory,
    feasibilityYes: form07.fields.feasibilityYes,
    feasibilityNo: form07.fields.feasibilityNo,
    costVariation: form07.fields.costVariation,
    vat: form07.fields.vat,
    totalCost: form07.fields.totalCost,
    tarProposalApprovalDate: form07.fields.tarProposalApprovalDate,
    landlordApprovalDate: form07.fields.landlordApprovalDate,
    tarConfirmationDate: form07.fields.tarConfirmationDate,
    tvrCompletionDate: form07.fields.tvrCompletionDate,
    tvrWorkClosureDate: form07.fields.tvrWorkClosureDate,
    floorManagerConfirmationDate: form07.fields.floorManagerConfirmationDate,
    rddConfirmationDate: form07.fields.rddConfirmationDate,
    tarApprovalDate: form07.fields.tarApprovalDate,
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
      FORM 07 - TVR PROPOSAL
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

  const renderTVRProposal = (
    <Paper variant="outlined">
      <CardHeader title="TVR Proposal" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Note: Please describe scope of work supporting documents i.e layout plans, proposal,
          justification, site condition photo, reference and other relevant details for landlord`s
          review and assessment.Unit Information
        </Typography>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Tenant Authorized Representative(TAR)
            </Typography>
            <Typography>{TAR_VALUE}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography>{TAR_DESIGNATION}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.tarProposalApprovalDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const TVRFeasibilityCost = (
    <Paper variant="outlined">
      <CardHeader
        title="TVR Feasibility and Cost"
        subheader="Cost is computed based on government standards"
      />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Feasibility of TVR:
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={2}>
            <FormGroup>
              <FormControlLabel
                control={<Checkbox checked={formData.feasibilityYes} />}
                label={
                  <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                    Yes
                  </Typography>
                }
                disabled
              />
            </FormGroup>
          </Grid>

          <Grid item xs={12} sm={2}>
            <FormGroup>
              <FormControlLabel
                control={<Checkbox checked={formData.feasibilityNo} />}
                label={
                  <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                    No
                  </Typography>
                }
                disabled
              />
            </FormGroup>
          </Grid>
        </Grid>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Cost of Variation</Typography>
            <Typography>{formData.costVariation}</Typography>
          </Grid>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">VAT</Typography>
            <Typography>{formData.vat}</Typography>
          </Grid>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Total Cost</Typography>
            <Typography>{formData.totalCost}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderTARApproval = (
    <Paper variant="outlined">
      <CardHeader title="Tenant/TAR Approval and Confirmation of TVR Cost" />
      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          By confirming, the Tenant/TAR agrees to pay 100% of the TVR cost.
        </Typography>
        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          To authorize and initiate TVR work, please submit this TVR form with approval/
          confirmation by Tenant/ TAR along with proof of TVR Payment.
        </Typography>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Tenant Authorized Representative(TAR)
            </Typography>
            <Typography>{TAR_VALUE}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography>{TAR_DESIGNATION}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.tarApprovalDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderTVRCondition = (
    <Paper variant="outlined">
      <CardHeader
        title="Tenant/TAR Approval and Confirmation of TVR Cost"
        subheader="Please read the conditions"
      />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          1. The tenant accepts responsibility on TVR works impacting the milestones, trade date and
          penalties including handover and rent start dates in the Lease Agreement.
        </Typography>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          2. Tenant to retain condition of the premises as per LOD.
        </Typography>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          3. `As-is` condition of the unit prior to vacating the premises is subject to Landlord`s
          approval.
        </Typography>
      </Stack>
    </Paper>
  );

  const renderTVRCompletionRecord = (
    <Paper variant="outlined">
      <CardHeader title="*TVR Completion Record (Internal Process)" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              TVR Completion Date
            </Typography>
            <Typography>{formData.tvrCompletionDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              TVR Work Closure Date
            </Typography>
            <Typography>{formData.tvrWorkClosureDate}</Typography>
          </Grid>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              RDD Representative Name
            </Typography>
            <Typography>{RDD_VALUE}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Confirmation Date</Typography>
            <Typography>{formData.rddConfirmationDate}</Typography>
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
            {renderTVRProposal}
            {TVRFeasibilityCost}
          </Stack>
        </Paper>
      </Box>

      {/* Page 2 */}
      <Box p={4} id="page2">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderTARApproval}
            {renderTVRCondition}
            {renderTVRCompletionRecord}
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
