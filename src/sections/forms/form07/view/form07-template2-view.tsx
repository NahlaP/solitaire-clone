'use client';
import React from 'react';
import {
  Box,
  CardHeader,
  Typography,
  Grid,
  Paper,
  Divider,
  Button,
  Stack,
  Checkbox,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  FormControlLabel,
} from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { IForm07 } from 'src/types/forms/form07';

import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';
import { Field } from 'src/components/hook-form';

export function Form07Template2View({ data }: { data: IForm07 }) {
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
    // const page3 = document.getElementById('page3');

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
      // await renderPageToPDF(page3, false);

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
        FORM 07 - TENANT VARIATION REQUEST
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

  const renderTvrProposal = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TVR PROPOSAL
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Stack spacing={2}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary', textAlign: 'justify' }}>
          Note: Please describe scope of work supporting documents i.e layout plans, proposal,
          justification, site condition photo, reference and other relevant details for landlord`s
          review and assessment.Unit Information
        </Typography>
        <Divider sx={{ borderStyle: 'dashed', my: 2 }} />

        <Typography variant="subtitle2" sx={{ color: 'text.primary', textAlign: 'justify' }}>
          Requested by:
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Tenant Authorized Representative
            </Typography>
            <Typography>{data.formFields.tvrProposalTar}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Date
            </Typography>
            <Typography>{data.formFields.tarProposalApprovalDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Box>
  );

  const renderTvrFeasibility = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TVR FEASIBILITY AND COST
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Cost is computed based on government standards
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Stack spacing={2}>
        <FormControlLabel
          control={<Checkbox checked={!!data.formFields.feasibiltyYes} disabled />}
          label="Yes"
        />
      </Stack>

      <Divider sx={{ borderStyle: 'dashed', my: 3 }} />

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary">
            Cost of Variation
          </Typography>
          <Typography>{data.formFields.costVariation}</Typography>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary">
            VAT
          </Typography>
          <Typography>{data.formFields.vat}</Typography>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary">
            Total Cost
          </Typography>
          <Typography>{data.formFields.totalCost}</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ borderStyle: 'dashed', my: 3 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Tenant Authorized Representative
          </Typography>
          <Typography>{data.formFields.feasabilityLanlord}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Date
          </Typography>
          <Typography>{data.formFields.landlordApprovalDate}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const renderTarApprovalOfCost = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TENANT/TAR APPROVAL AND CONFIRMATION OF TVR COST
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Stack spacing={2}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary', textAlign: 'justify' }}>
          By confirming, the Tenant/TAR agrees to pay 100% of the TVR cost.
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary', textAlign: 'justify' }}>
          To authorize and initiate TVR work, please submit this TVR form with approval/
          confirmation by Tenant/ TAR along with proof of TVR Payment.
        </Typography>

        <Divider sx={{ borderStyle: 'dashed', my: 2 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Tenant Authorized Representative
            </Typography>
            <Typography>{data.formFields.tvrProposalTar}</Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Designation
            </Typography>
            <Typography>{data.formFields.tarApprovalDesignation}</Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Date
            </Typography>
            <Typography>{data.formFields.tarConfirmationDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Box>
  );

  const renderTarApprovalOfCostConditions = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TENANT/TAR APPROVAL AND CONFIRMATION OF TVR COST
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Please read the conditions
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Stack spacing={2}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary', textAlign: 'justify' }}>
          1. The tenant accepts responsibility on TVR works impacting the milestones, trade date and
          penalties including handover and rent start dates in the Lease Agreement.
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary', textAlign: 'justify' }}>
          2. Tenant to retain condition of the premises as per LOD.
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary', textAlign: 'justify' }}>
          3. `As-is` condition of the unit prior to vacating the premises is subject to Landlord`s
          approval.
        </Typography>
      </Stack>
    </Box>
  );

  const renderTvrCompletionRecord = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        *TVR COMPLETION RECORD (Internal Process)
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            TVR Completion Date
          </Typography>
          <Typography>{data.formFields.tvrCompletionDate}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            TVR Work Closure Date
          </Typography>
          <Typography>{data.formFields.tvrWorkClosureDate}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            LL PM/FM Representative Name
          </Typography>
          <Typography>{data.formFields.llPMFMName}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            RDD Representative Name
          </Typography>
          <Typography>{data.formFields.rddName}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Confirmation Date
          </Typography>
          <Typography>{data.formFields.floorManagerConfirmationDate}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Confirmation Date
          </Typography>
          <Typography>{data.formFields.rddConfirmationDate}</Typography>
        </Grid>
      </Grid>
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
            {renderTvrProposal}
            {renderTvrFeasibility}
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
            {renderTarApprovalOfCost}
            {renderTarApprovalOfCostConditions}
            {renderTvrCompletionRecord}
            <SignatureSection signatures={data.signatures || []} />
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
