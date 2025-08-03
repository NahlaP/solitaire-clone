'use client';
import React from 'react';
import {
  Box,
  CardHeader,
  Checkbox,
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

import { IFormKOM2, IMOM } from 'src/types/forms/formKOM2';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

export function FormKOM2TemplateView({ data }: { data: IFormKOM2 }) {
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
        KICK-OFF ACKNOWLEDGEMENT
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

  const renderMeeting = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        MEETING
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Subject</TableCell>
            <TableCell>Date of Meeting</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.formFields.meetingList?.map((item, idx) => (
            <TableRow key={item.id || idx}>
              <TableCell>{item.subject}</TableCell>
              <TableCell>{item.meetingDate}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );

  const documentChecklist = [
    {
      checked: data.formFields.checklist.archTenantManual,
      label: 'Design Criteria / Tenant Manual - ARCH',
    },
    {
      checked: data.formFields.checklist.mepMatrix,
      label: 'Condition of Premises / MEP Matrix (refer to LOD)',
    },
    {
      checked: data.formFields.checklist.archLOD,
      label: 'Architectural Lease Outline Diagram (LOD)',
    },
    {
      checked: data.formFields.checklist.mepTenanManual,
      label: 'Design Criteria / Tenant Manual - MEP',
    },
    {
      checked: data.formFields.checklist.mepLOD,
      label: 'MEP Lease Outline Diagram (LOD)',
    },
    {
      checked: data.formFields.checklist.archMepRequirements,
      label: 'Others - ARCH & MEP Mandatory Requirements',
    },
    {
      checked: data.formFields.checklist.logisticsManual,
      label:
        'Logistic Manual - To Handover to Tenant$s PM/Contractore at the time of Pre-Mobilization Meeting',
    },
  ];

  const renderChecklistAcknowledgement = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        ACKNOWLEDGEMENT RECEIPT OF RDD DOCUMENTS
      </Typography>
      <Divider sx={{ my: 2, mb: 2 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            KOM Date
          </Typography>
          <Typography>{data.formFields.KOMDate}</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ borderStyle: 'dashed', mt: 2, mb: 4 }} />

      <Box
        columnGap={2}
        rowGap={3}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          md: 'repeat(2, 1fr)',
        }}
      >
        {documentChecklist.map((item, idx) => (
          <Stack direction="row" alignItems="center" spacing={1} key={idx}>
            <Checkbox checked={!!item.checked} disabled />
            <Typography variant="body2">{item.label}</Typography>
          </Stack>
        ))}
      </Box>
    </Box>
  );

  const renderTenantAcknowledgement = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TENANT ACKNOWLEDGEMENT
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          The Tenant hereby acknowledged receipt of the documents from Landlord's Retail Design and
          Delivery (RDD) team as listed/checked above.
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          The Tenant further acknowledged that the unit's Fit-out process has started from Kick-off
          meeting date and shall fully comply with associated obligations pursuant to the Lease.
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'justify' }}>
          The Tenant undertakes that the Landlord will not be held liable for any cost associated to
          design and fitout process in the event of non-execution or termination of Lease Agreement.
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
            {renderMeeting}
            {renderChecklistAcknowledgement}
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
            {renderTenantAcknowledgement}
            <Box id="page2">{renderSignature}</Box>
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
