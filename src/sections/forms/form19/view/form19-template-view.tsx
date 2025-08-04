'use client';
import React from 'react';
import { Box, CardHeader, Typography, Grid, Paper, Divider, Button, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { type Form19SchemaType } from 'src/types/forms/form19';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

export function Form19TemplateView({ data }: { data: Form19SchemaType }) {
  const { categories, fetchCategories } = useCategoryStore();

  React.useEffect(() => {
    if (categories.length === 0) fetchCategories();
  }, [categories, fetchCategories]);

  const category = categories.find((cat) => cat.id === data.categoryId);
  const subcategory = categories.find((cat) => cat.id === data.subcategoryId);

  const categoryName = data.categoryName || category?.name || '';
  const subcategoryName = data.subcategoryName || subcategory?.name || '';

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
        FORM 19 - PERMISSION TO TRADE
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

  const renderpenaltyStatement = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        PENALTY STATEMENT
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Cost is computed based on government standards
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Typography variant="subtitle1" color="text.secondary">
        Penalties Due
      </Typography>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary">
            Late Opening Penalty
          </Typography>
          <Typography>{data.formFields.lateOpeningPenalty}</Typography>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary">
            Other Amount
          </Typography>
          <Typography>{data.formFields.otherAmount}</Typography>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary">
            Total
          </Typography>
          <Typography>{data.formFields.total}</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ borderStyle: 'dashed', mt: 5, mb: 5 }} />

      <Typography variant="subtitle2" color="text.secondary">
        *If applicable, please refer to attached fit-out summary and calculation
      </Typography>
    </Box>
  );

  const renderPermissionToTradeTenant = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        PERMISSION TO TRADE REQUEST (TENANT)
      </Typography>

      <Divider sx={{ my: 2 }} />
      <Typography variant="subtitle2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
        We, the tenant confirm to have completed all works including pre-opening requirements.
        Requesting for permission to allow us to open our unit for operation to trade on date:
        ______.
      </Typography>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Tenant Assigned Representative Name
          </Typography>
          <Typography>{data.formFields.tarName}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Approval Date
          </Typography>
          <Typography>{data.formFields.tarApprovalDate}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const renderPermissionToTradeLanlordNOC1 = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        PERMISSION TO TRADE-LANDLORD NOC
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Retail Design & Delivery Department
          </Typography>
          <Typography>{data.formFields.rddName}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Approval Date
          </Typography>
          <Typography>{data.formFields.rddApprovalDate}</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ borderStyle: 'dashed', mt: 4, mb: 2 }} />

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Facilities Management
          </Typography>
          <Typography>{data.formFields.facilitiesManagementName}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Approval Date
          </Typography>
          <Typography>{data.formFields.facilitiesManagementApprovalDate}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const renderPermissionToTradeLanlordNOC2 = (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Finance Department
          </Typography>
          <Typography>{data.formFields.financeDepartmentName}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Approval Date
          </Typography>
          <Typography>{data.formFields.financeDepartmentApprovalDate}</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ borderStyle: 'dashed', mt: 4, mb: 2 }} />

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Leasing Department
          </Typography>
          <Typography>{data.formFields.leasingDepartmentName}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Approval Date
          </Typography>
          <Typography>{data.formFields.leasingDepartmentApprovalDate}</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ borderStyle: 'dashed', mt: 4, mb: 2 }} />

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Retail Relationship
          </Typography>
          <Typography>{data.formFields.retailRelationshipName}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Approval Date
          </Typography>
          <Typography>{data.formFields.retailRelationshipApprovalDate}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const renderSignature = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        SIGNATORIES
      </Typography>

      <Divider sx={{ my: 2 }} />

      <SignatureSection signatures={data.signatures || []} />
    </Box>
  );

  return (
    <>
      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page1">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />
          {renderHeader}

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
            {/* Section 1: Tenancy Location */}
            {renderLease}
            {/* Section 2 */}
            {renderpenaltyStatement}
            {/* Section 3 */}
            {renderPermissionToTradeTenant}
            {renderPermissionToTradeLanlordNOC1}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page2">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
            {/* Section 3 */}
            {renderPermissionToTradeLanlordNOC2}
            {renderSignature}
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
