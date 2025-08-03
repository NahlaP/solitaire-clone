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
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { IForm03 } from 'src/types/forms/form03';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

export function Form03Template2View({ data }: { data: IForm03 }) {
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
        FORM 03- TENANT'S FIT-OUT PROGRAMME MILESTONE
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

  const renderMilestone1 = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        MILESTONE DATES as per the LEASE
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Checklist
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Milestone</TableCell>
            <TableCell>Days</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>1. Kick-Off Meeting</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.komDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>2. Tenant Authorized Rep(TAR) Appointment (Form 2)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.tarAppointmentDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>3. Designer Appointment (Form 2)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.designerAppointmentDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>4. *Concept Design Submission (Form 4)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.conceptDesignSubmissionDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>5. *ARCH Detail Design Compliant submission date 5/5a</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.archDetailCompliantSubmissionDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>6. *MEP Detail Design Compliant submission date (Form 6)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.mepDrawingCompliantSubmissionDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>7. Contractor Appointment (Form 2)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.contractorAppointmentDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>8. *Fit-out period as per the lease (no. of)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.fitOutAsPerLeaseDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>9. Municipality building permit</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.municipalityBuildingPermitDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>10. Civil Defense Fire Life Safety drawing approval</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.civilDefenseFireLifeSafetyApprovalDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>11. Civil Defense LPG drawing approval (if applicable)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.civilDefenseShopDrawingApprovalLPGDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>12. SEC/W&E drawing approval</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.weDrawingApprovalDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>13. OTHERS: CID/HA/CB/Food Authority (if applicable)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.othersDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>14. *Estimated Unit Handover/ Fit-out Commencement Date (Form 8)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.earlyUnitHandoverDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>15. Site Mobilization NOC can proceed upon compliance (Form 9)</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.siteMobilizationNOCDate}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Box>
  );

  const renderMilestone2 = (
    <Box sx={{ p: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Milestone</TableCell>
            <TableCell>Days</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>16. Ceiling Closure</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.ceilingClosureDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>17. Shop Front Start</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.shopFrontStartDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>18. Second Fix Start</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.secondFixStartDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>19. Shop front Completion and Signage</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.shopFrontCompletionAndSignageDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>20. MEP Services Energization Start</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.mepServicesEnergisationStartDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>21. Merchandise/ Stocking Start</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.merchandisingStartDate}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>22. *Estimated Opening Date</TableCell>
            <TableCell>-</TableCell>
            <TableCell>{data.formFields.estimatedOpeningTradeDate}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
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
            {renderMilestone1}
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
            {renderMilestone2}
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
