'use client';

import React from 'react';
import { Box, Button, CardHeader, Typography, Grid, Paper, Divider, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import form03 from 'src/_mock/_units/GF-09/FORM03.json';

export function Form03TemplateView() {
  const formData = {
    development: form03.tenantDetails.shop,
    area: form03.unitDetails.area,
    unitNumber: form03.unitDetails.unitNumber,
    floor: form03.unitDetails.floor,
    zone: form03.unitDetails.zone,
    category: form03.unitDetails.category,
    subCategory: form03.unitDetails.subCategory,
    komDate: form03.fields.komDate,
    tarAppointmentDate: form03.fields.tarAppointmentDate,
    designerAppointmentDate: form03.fields.designerAppointmentDate,
    conceptDesignSubmissionDate: form03.fields.conceptDesignSubmissionDate,
    archDetailCompliantSubmissionDate: form03.fields.archDetailCompliantSubmissionDate,
    mepDrawingCompliantSubmissionDate: form03.fields.mepDrawingCompliantSubmissionDate,
    contractorAppointmentDate: form03.fields.contractorAppointmentDate,
    fitOutAsPerLeaseDate: form03.fields.fitOutAsPerLeaseDate,
    municipalityBuildingPermitDate: form03.fields.municipalityBuildingPermitDate,
    civilDefenseFireLifeSafetyApprovalDate: form03.fields.civilDefenseFireLifeSafetyApprovalDate,
    civilDefenseShopDrawingApprovalLPGDate: form03.fields.civilDefenseShopDrawingApprovalLPGDate,
    weDrawingApprovalDate: form03.fields.weDrawingApprovalDate,
    othersDate: form03.fields.othersDate,
    earlyUnitHandoverDate: form03.fields.earlyUnitHandoverDate,
    siteMobilizationNOCDate: form03.fields.siteMobilizationNOCDate,
    leaseFitOutCommencementDate: form03.fields.leaseFitOutCommencementDate,
    ceilingClosureDate: form03.fields.ceilingClosureDate,
    shopFrontStartDate: form03.fields.shopFrontStartDate,
    shopFrontCompletionAndSignageDate: form03.fields.shopFrontCompletionAndSignageDate,
    secondFixStartDate: form03.fields.secondFixStartDate,
    mepServicesEnergisationStartDate: form03.fields.mepServicesEnergisationStartDate,
    merchandisingStartDate: form03.fields.merchandisingStartDate,
    estimatedOpeningTradeDate: form03.fields.estimatedOpeningTradeDate,
    penalty: form03.fields.penalty,
    time: form03.fields.time,
    tarConfirmationDate: form03.fields.tarConfirmationDate,
    landlordConfirmationDate: form03.fields.landlordConfirmationDate,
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
      FORM 03 - TENANT'S FIT-OUT PROGRAMME MILESTONE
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

  const renderMilestone1 = (
    <Paper variant="outlined">
      <CardHeader title="MILESTONE DATES as per the LEASE" subheader="Milestone Details" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Design
        </Typography>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          1. Kick-off Meeting
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.komDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          2. Tenant Authorized Rep(TAR) Appointment (Form 2)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.tarAppointmentDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          3. Designer Appointment (Form 2)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.designerAppointmentDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          4. *Concept Design Submission (Form 4)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.conceptDesignSubmissionDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          5. *ARCH Detail Design Compliant submission date 5/5a
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.archDetailCompliantSubmissionDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          6. *MEP Detail Design Compliant submission date (Form 6)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.mepDrawingCompliantSubmissionDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          7. Contractor Appointment (Form 2)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.contractorAppointmentDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          8. *Fit-out period as per the lease (no. of)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.fitOutAsPerLeaseDate}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Authority
        </Typography>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          9. Municipality building permit
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.municipalityBuildingPermitDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          10. Civil Defense Fire Life Safety drawing approval
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.civilDefenseFireLifeSafetyApprovalDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          11. Civil Defense LPG drawing approval (if applicable)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.civilDefenseShopDrawingApprovalLPGDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          12. SEC/W&E drawing approval
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.weDrawingApprovalDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          13. OTHERS: CID/HA/CB/Food Authority (if applicable)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.othersDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderMilestone2 = (
    <Paper variant="outlined">
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Execution
        </Typography>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          14. *Estimated Unit Handover/ Fit-out Commencement Date (Form 8)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.earlyUnitHandoverDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          15. Site Mobilization NOC can proceed upon compliance (Form 9)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.siteMobilizationNOCDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          16. Ceiling Closure
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.ceilingClosureDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          17. Shop Front Start
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.shopFrontStartDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          18. Second Fix Start
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.secondFixStartDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          19. Shop front Completion and Signage
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.shopFrontCompletionAndSignageDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          20. MEP Services Energization Start
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.mepServicesEnergisationStartDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          21. Merchandise/ Stocking Start
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.merchandisingStartDate}</Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          22. *Estimated Opening Date
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.estimatedOpeningTradeDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderPenalty = (
    <Paper variant="outlined">
      <CardHeader title="PENALTY STRUCTURE" subheader="(applicable as per Lease)" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          Penalty
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Amount</Typography>
            <Typography>{formData.penalty}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Time</Typography>
            <Typography>{formData.time}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderConfirmation = (
    <Paper variant="outlined">
      <CardHeader title="MILESTONE PROGRAM CONFIRMATION" subheader="Signatories" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Tenant Authorized Representative(TAR)
            </Typography>
            <Typography>Nashwa Hijazi</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Confirmation Date</Typography>
            <Typography>{formData.tarConfirmationDate}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Landlord Representative (RDD)
            </Typography>
            <Typography>Vilma Gandia</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Confirmation Date</Typography>
            <Typography>{formData.landlordConfirmationDate}</Typography>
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
            {renderMilestone1}
          </Stack>
        </Paper>
      </Box>

      {/* Page 2 */}
      <Box p={4} id="page2">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderMilestone2}
            {renderPenalty}
            {renderConfirmation}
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
