'use client';
import React from 'react';
import { Box, CardHeader, Typography, Grid, Paper, Divider, Button, Stack } from '@mui/material';
import { DashboardContent } from 'src/layouts/dashboard';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';
import { Logo } from 'src/components/logo';

import { paths } from 'src/routes/paths';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { IForm02A } from 'src/types/forms/form02A';
import SignatureSection from '../../extraction/signature-section';
import { useCategoryStore } from 'src/store/useCategories';

export function Form02aTemplate2View({ data }: { data: IForm02A }) {
  const isMobile = useIsMobile();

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

  const renderHeader = (
    <Box sx={{ mb: 4, textAlign: 'center' }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        FORM 02A - TAR APPOINTMENT APPROVAL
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

  const renderTARContactDetails = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TAR
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Contact Details
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Tenant Assigned Representative Name
          </Typography>
          <Typography>
            {data.formFields.tarFirstName} {data.formFields.tarLastName}
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Designation
          </Typography>
          <Typography>{data.formFields.tarDesignation}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Contact Number
          </Typography>
          <Typography>{data.formFields.tarContactNo}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Email
          </Typography>
          <Typography>{data.formFields.tarEmail}</Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Address
          </Typography>
          <Typography>{data.formFields.tarAddress}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const renderTenantResponsibility = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TENANCY LOCATION
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Tenant Responsibility
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          We, the tenant confirm to have read and understood the Tenant Manual and Retail Design &
          Delivery (RDD) process as well as the information pertinent to the fit-out of our unit as
          per the Lease Agreement. We confirm our responsibility to the quality of designs being
          submitted for Landlord review and work performance of our above appointed team, including
          their agents and sub-contractors. We shall ensure that they comply with the rules,
          regulations, procedures, HSE standards, work permit system and approvals required by
          Landlord/RDD team and the local authorities. We shall execute the work only in accordance
          with approved drawings. We authorize the above team to perform all the necessary required
          action including direct correspondence, communications and granting of site access upon
          approval from Landlord/RDD team.
        </Typography>
      </Stack>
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
            heading={isMobile ? 'FORM 02A' : 'FORM 02A- TAR APPOINTMENT APPROVAL'}
            links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Form 02A' }]}
            sx={{ mb: { xs: 0, md: 2 } }}
            action={data.statusId === 2 && <Chip comment={data.reviewerComments} />}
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
                {/* Section 2 */}
                {renderTARContactDetails}
                {/* Section 3 */}
                {renderTenantResponsibility}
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
        </div>
      </DashboardContent>
    </>
  );
}
