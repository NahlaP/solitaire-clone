'use client';
import React from 'react';
import {
  Box,
  Checkbox,
  FormGroup,
  FormControlLabel,
  Typography,
  Grid,
  Paper,
  Divider,
  Button,
  Stack,
  TextField,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { IForm04 } from 'src/types/forms/form04';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

export function Form04Template2View({ data }: { data: IForm04 }) {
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
        FORM 04 - CONCEPT DESIGN SUBMISSION LIST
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

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Shop Name
          </Typography>
          <Typography>{data.shopName}</Typography>
        </Grid>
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
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Unit Zone
          </Typography>
          <Typography>{data.zone}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Unit Category
          </Typography>
          <Typography>{categoryName}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Sub-Category
          </Typography>
          <Typography>{subcategoryName}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const checklistItems = [
    {
      checked: data.formFields.checklist1,
      label: '1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF',
    },
    { checked: data.formFields.checklist2, label: 'All Drawings are fully dimensioned (metric)' },
    { checked: data.formFields.checklist3, label: 'All Drawings are fully referenced in English' },
    { checked: data.formFields.checklist4, label: 'Line shops and restaurants use: 1/50 scale' },
    { checked: data.formFields.checklist5, label: 'Anchors and mini-majors : 1/100 scale' },
    { checked: data.formFields.checklist6, label: 'Materials are clearly referenced on drawings' },
    {
      checked: data.formFields.checklist7,
      label: 'Names of materials manufactures to be included',
    },
    {
      checked: data.formFields.checklist8,
      label: 'Photos of actual materials sample to be included',
    },
    { checked: data.formFields.checklist9, label: 'Others - please indicate here:' },
  ];

  const requiredChecklist = [
    {
      checked: data.formFields.checklist10,
      label: 'Furniture layout plan with merchandising & services',
    },
    { checked: data.formFields.checklist11, label: 'Flooring Plan' },
    {
      checked: data.formFields.checklist12,
      label: 'Reflected Ceiling Plan with lighting and AC Diffuser layout',
    },
    { checked: data.formFields.checklist13, label: 'Interior section elevation (at least 2)' },
    { checked: data.formFields.checklist14, label: 'Shopfront elevation with SIGNAGE' },
    {
      checked: data.formFields.checklist15,
      label: 'Shopfront section (at least 1 through entrance and 1 through window display)',
    },
    {
      checked: data.formFields.checklist16,
      label: 'Photos of previous shops or anything that helps explain the concept',
    },
    {
      checked: data.formFields.checklist17,
      label: '3D rendered perspective of Shopfront with Signage minimum 3 views',
    },
    {
      checked: data.formFields.checklist18,
      label: '3D Interior rendered perspectives with minimum 3 views',
    },
  ];

  const renderSubmittalChecklist1 = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        SUBMITTAL CHECKLIST
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Stack spacing={2}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          Conditions:
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          1. Minimum requirements as indicated by an asterisk (*) for a submission to be accepted as
          per Lease.
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          2. All changes on revised submission to be highlighted.
        </Typography>
        <Divider />
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Standard Format Required
        </Typography>
        <List>
          {checklistItems.map((item, idx) => (
            <ListItem key={idx} disableGutters sx={{ py: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                <Checkbox checked={item.checked} disabled sx={{ p: 0, mr: 1, mt: '2px' }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    {item.label}
                  </Typography>
                </Box>
              </Box>
            </ListItem>
          ))}
        </List>

        <TextField value={data.formFields.others} multiline rows={2} disabled sx={{ mt: 1 }} />
        <Divider sx={{ borderStyle: 'dashed', my: 2 }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Checklist of Required Submission
        </Typography>
        <List>
          {requiredChecklist.map((item, idx) => (
            <ListItem key={idx} disableGutters sx={{ py: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                <Checkbox checked={item.checked} disabled sx={{ p: 0, mr: 1, mt: '2px' }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    {item.label}
                  </Typography>
                </Box>
              </Box>
            </ListItem>
          ))}
        </List>
      </Stack>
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
            {renderSubmittalChecklist1}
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
