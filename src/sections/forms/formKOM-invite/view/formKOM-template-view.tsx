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

import { IFormKOMInvite } from 'src/types/forms/formKOM-invite';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

export function FormKOMTemplateView({ data }: { data: IFormKOMInvite }) {
  const { categories, fetchCategories } = useCategoryStore();

  React.useEffect(() => {
    if (categories.length === 0) fetchCategories();
  }, [categories, fetchCategories]);

  const category = categories.find((cat) => cat.id === data.categoryId);
  const subcategory = categories.find((cat) => cat.id === data.subcategoryId);

  const categoryName = data.categoryName || category?.name || '';
  const subcategoryName = data.subcategoryName || subcategory?.name || '';

  const waitForImages = (container: HTMLElement) => {
    const images = Array.from(container.getElementsByTagName('img'));
    return Promise.all(
      images.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.onload = img.onerror = resolve;
            })
      )
    );
  };

  const downloadPDF = async () => {
    const page1 = document.getElementById('page1');
    // const page2 = document.getElementById('page2');

    if (!page1) {
      toast.error('Unable to find one or more sections to generate the PDF.');
      return;
    }

    await waitForImages(page1);
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');

      const renderPageToPDF = async (element: HTMLElement, isFirstPage: boolean) => {
        const canvas = await html2canvas(element, { scale: 2, useCORS: true });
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
        KICK-OFF MEETING INVITE
      </Typography>
    </Box>
  );

  const renderLease = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        RECIPIENT DETAILS
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ p: 2, mt: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" color="text.secondary">
              To:
            </Typography>
            {data.formFields.to && data.formFields.to.length > 0 ? (
              data.formFields.to.map((email, idx) => <Typography key={idx}>{email}</Typography>)
            ) : (
              <Typography color="text.disabled">-</Typography>
            )}
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" color="text.secondary">
              CC:
            </Typography>
            {data.formFields.cc && data.formFields.cc.length > 0 ? (
              data.formFields.cc.map((email, idx) => <Typography key={idx}>{email}</Typography>)
            ) : (
              <Typography color="text.disabled">-</Typography>
            )}
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" color="text.secondary">
              BCC:
            </Typography>
            {data.formFields.bcc && data.formFields.bcc.length > 0 ? (
              data.formFields.bcc.map((email, idx) => <Typography key={idx}>{email}</Typography>)
            ) : (
              <Typography color="text.disabled">-</Typography>
            )}
          </Grid>
        </Grid>
      </Box>
    </Box>
  );

  const renderMeetingDetails = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        MEETING DETAILS
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ p: 2, mt: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Meeting Link:
            </Typography>
            <Typography>
              {data.formFields.meetingLink || <span style={{ color: '#aaa' }}>-</span>}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Time:
            </Typography>
            <Typography>
              {data.formFields.meetingTime ? (
                new Date(data.formFields.meetingTime).toLocaleString()
              ) : (
                <span style={{ color: '#aaa' }}>-</span>
              )}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary">
              Message:
            </Typography>
            <Typography>
              {data.formFields.message || <span style={{ color: '#aaa' }}>-</span>}
            </Typography>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );

  const renderComments = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Comments
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ p: 2, mt: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary">
              Comments:
            </Typography>
            <Typography>
              {data.formFields.comment || <span style={{ color: '#aaa' }}>-</span>}
            </Typography>
          </Grid>
        </Grid>
      </Box>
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
            {renderMeetingDetails}
            {renderComments}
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
