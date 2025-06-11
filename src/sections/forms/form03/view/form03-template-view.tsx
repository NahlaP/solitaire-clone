'use client';

import React from 'react';
import { Box, Button, CardHeader, Typography, Grid, Paper, Divider, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import form03 from 'src/_mock/_units/GF-09/FORM03.json';
import { IForm03 } from 'src/types/forms/form03';

export function Form03TemplateView({
  data
}: {
  data: IForm03
}) {


  const downloadPDF = async () => {
    const page1 = document.getElementById('page1');
    // const page2 = document.getElementById('page2');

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
      // await renderPageToPDF(page2, false);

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
          <Typography>{data.shopName}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Area (sqm)</Typography>
            <Typography>{0}</Typography>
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
            <Typography>{data.formFields.komDate}</Typography>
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
            <Typography>{data.formFields.tarAppointmentDate}</Typography>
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
            <Typography>{data.formFields.designerAppointmentDate}</Typography>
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
            <Typography>{data.formFields.conceptDesignSubmissionDate}</Typography>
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
            <Typography>{data.formFields.archDetailCompliantSubmissionDate}</Typography>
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
            <Typography>{data.formFields.mepDrawingCompliantSubmissionDate}</Typography>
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
            <Typography>{data.formFields.contractorAppointmentDate}</Typography>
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
            <Typography>{data.formFields.fitOutAsPerLeaseDate}</Typography>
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
            <Typography>{data.formFields.municipalityBuildingPermitDate}</Typography>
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
            <Typography>{data.formFields.civilDefenseFireLifeSafetyApprovalDate}</Typography>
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
            <Typography>{data.formFields.civilDefenseShopDrawingApprovalLPGDate}</Typography>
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
            <Typography>{data.formFields.weDrawingApprovalDate}</Typography>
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
            <Typography>{data.formFields.othersDate}</Typography>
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
            <Typography>{data.formFields.earlyUnitHandoverDate}</Typography>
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
            <Typography>{data.formFields.siteMobilizationNOCDate}</Typography>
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
            <Typography>{data.formFields.ceilingClosureDate}</Typography>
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
            <Typography>{data.formFields.shopFrontStartDate}</Typography>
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
            <Typography>{data.formFields.secondFixStartDate}</Typography>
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
            <Typography>{data.formFields.shopFrontCompletionAndSignageDate}</Typography>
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
            <Typography>{data.formFields.mepServicesEnergisationStartDate}</Typography>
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
            <Typography>{data.formFields.merchandisingStartDate}</Typography>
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
            <Typography>{data.formFields.estimatedOpeningTradeDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  // const renderPenalty = (
  //   <Paper variant="outlined">
  //     <CardHeader title="PENALTY STRUCTURE" subheader="(applicable as per Lease)" />
  //     <Divider sx={{ mt: 2 }} />
  //     <Stack spacing={3} sx={{ p: 3 }}>
  //       <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
  //         Penalty
  //       </Typography>
  //       <Grid container spacing={2}>
  //         <Grid item xs={12} sm={6}>
  //           <Typography fontWeight="bold">Amount</Typography>
  //           <Typography>{data.formFields.penalty}</Typography>
  //         </Grid>
  //         <Grid item xs={12} sm={6}>
  //           <Typography fontWeight="bold">Time</Typography>
  //           <Typography>{data.formFields.time}</Typography>
  //         </Grid>
  //       </Grid>
  //     </Stack>
  //   </Paper>
  // );

  // const renderConfirmation = (
  //   <Paper variant="outlined">
  //     <CardHeader title="MILESTONE PROGRAM CONFIRMATION" subheader="Signatories" />
  //     <Divider sx={{ mt: 2 }} />
  //     <Stack spacing={3} sx={{ p: 3 }}>
  //       <Grid container spacing={2}>
  //         <Grid item xs={12} sm={4}>
  //           <Typography fontWeight="bold" sx={{ mb: 10 }}>
  //             Tenant Authorized Representative(TAR)
  //           </Typography>
  //           <Typography>Nashwa Hijazi</Typography>
  //         </Grid>
  //         <Grid item xs={12} sm={4}>
  //           <Typography fontWeight="bold">Confirmation Date</Typography>
  //           <Typography>{data.formFields.tarConfirmationDate}</Typography>
  //         </Grid>
  //       </Grid>

  //       <Divider sx={{ borderStyle: 'dashed' }} />

  //       <Grid container spacing={2}>
  //         <Grid item xs={12} sm={4}>
  //           <Typography fontWeight="bold" sx={{ mb: 10 }}>
  //             Landlord Representative (RDD)
  //           </Typography>
  //           <Typography>Vilma Gandia</Typography>
  //         </Grid>
  //         <Grid item xs={12} sm={4}>
  //           <Typography fontWeight="bold">Confirmation Date</Typography>
  //           <Typography>{data.formFields.landlordConfirmationDate}</Typography>
  //         </Grid>
  //       </Grid>
  //     </Stack>
  //   </Paper>
  // );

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
