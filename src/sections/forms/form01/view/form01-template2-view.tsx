'use client';
import React from 'react';
import { Box, CardHeader, Typography, Grid, Paper, Divider, Button, Stack } from '@mui/material';
import { DashboardContent } from 'src/layouts/dashboard';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { Logo } from 'src/components/logo';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

import { paths } from 'src/routes/paths';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { IPostPtlf, PostPtlfSchemaType } from 'src/types/ptlf';

export function Form01Template2View({ data }: { data: IPostPtlf }) {
  const isMobile = useIsMobile();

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

  const renderHeader = (
    <Box sx={{ mb: 4, textAlign: 'center' }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        FORM 01 - PROPOSAL TO LEASE FORM
      </Typography>
    </Box>
  );

  const renderLease = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TENANCY LOCATION
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Development and Unit Information
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Shop Name
          </Typography>
          <Typography>{data.shopName}</Typography>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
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
        {/* <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Unit Zone
          </Typography>
          <Typography>{data.zone}</Typography>
        </Grid> */}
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
  );

  const renderContactDetails = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TENANT CONTACT DETAILS
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Leasing and Tenant Contact Information
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Parent Company/Group
          </Typography>
          <Typography>{data.parentCompanyName}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Company Name
          </Typography>
          <Typography>{data.companyName}</Typography>
        </Grid>
      </Grid>

      <Grid item xs={12} md={6} sx={{ mt: 3 }}>
        <Typography variant="subtitle2" color="text.secondary">
          Permitted Use
        </Typography>
        <Typography>{data.formFields.permittedUse}</Typography>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Leasing Contact Person
          </Typography>
          <Typography>{data.formFields.leasingAdminName}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Designation
          </Typography>
          <Typography>{data.formFields.contactPersons1Designation}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Email
          </Typography>
          <Typography>{data.formFields.contactPersons1Email}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Telephone/ Mobile Number
          </Typography>
          <Typography>{data.formFields.contactPersons1Number}</Typography>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 0.5 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Comment
          </Typography>
          <Typography>{data.formFields.tenantComments}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const renderKeyDates = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        KEY DATES
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Important Dates and Timelines
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Term
          </Typography>
          <Typography>{data.formFields.Term}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Fit Out Period (Days)
          </Typography>
          <Typography>{data.formFields.fitOutPeriodDays}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Estimated Fit Out Commencement Date
          </Typography>
          <Typography>{data.formFields.commencementDate}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Comment
          </Typography>
          <Typography>{data.formFields.commencementComment}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Estimated Opening Date
          </Typography>
          <Typography>{data.formFields.estimatedOpeningDate}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Comment
          </Typography>
          <Typography>{data.formFields.estimatedOpeningComment}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Lease Expiry Date
          </Typography>
          <Typography>{data.formFields.leaseExpiryDate}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Comment
          </Typography>
          <Typography>{data.formFields.leaseExpiryComment}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Building Opening Date
          </Typography>
          <Typography>{data.formFields.buildingOpeningDate}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Comment
          </Typography>
          <Typography>{data.formFields.buildingOpeningComment}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Date of Handover
          </Typography>
          <Typography>{data.formFields.handOverDate}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Comment
          </Typography>
          <Typography>{data.formFields.handoverComment}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Concept Design Submission
          </Typography>
          <Typography>{data.formFields.conceptDesignDate}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Comment
          </Typography>
          <Typography>{data.formFields.conceptDesignComment}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Detailed Design Submission
          </Typography>
          <Typography>{data.formFields.detailedDesignDate}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Comment
          </Typography>
          <Typography>{data.formFields.detailedDesignComment}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const renderNotificationToReleaseUnitDrawings = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        NOTIFICATION TO RELEASE UNIT DRAWINGS
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Leasing Admin, Approved Leasing
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Leasing Admin
          </Typography>
          <Typography>{data.formFields.leasingAdminName}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Approved Leasing
          </Typography>
          <Typography>{data.formFields.approvedLeasingName}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Date Issued
          </Typography>
          <Typography>{data.formFields.dateIssued}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const renderNotifToProceedWithKickoff = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        NOTIFICATION TO PROCEED WITH KICK OFF
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Tenant Coordination Team
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Leasing Admin
          </Typography>
          <Typography>{data.formFields.leasingAdminName}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Date Issued
          </Typography>
          <Typography>{data.formFields.dateIssued}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  return (
    <>
      <DashboardContent>
        <div
          style={{
            position: 'sticky',
            top: '64px',
            zIndex: 1,
            backgroundColor: '#F5F3E9',
            backdropFilter: 'blur(2px)',
          }}
        >
          <CustomBreadcrumbs
            heading={isMobile ? 'FORM 01' : 'FORM 01 - PROPOSAL TO LEASE FORM'}
            links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Form 01' }]}
            sx={{ mb: { xs: 3, md: 3 } }}
            action={data.statusId === 2 && <Chip />}
          />
        </div>
        <div>
          <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page1">
            {/* Header */}
            <Paper sx={{ p: 4 }}>
              <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />
              {renderHeader}

              {/* Main Form Content */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
                {/* Section 1: Tenancy Location */}
                {renderLease}
                {/* Section 2: Tenant Contact Details */}
                {renderContactDetails}
              </Box>
            </Paper>
          </Box>

          <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page2">
            {/* Header */}
            <Paper sx={{ p: 4 }}>
              <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

              {/* Main Form Content */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
                {/* Section 3: Key Dates */}
                {renderKeyDates}
                {/* Section 4: Notification to Release Unit Drawings */}
                {renderNotificationToReleaseUnitDrawings}
                {/* Section 5: Notification to Proceed with Kick-Off */}
                {renderNotifToProceedWithKickoff}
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
        </div>
      </DashboardContent>
    </>
  );
}
