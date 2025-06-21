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
} from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { IForm05 } from 'src/types/forms/form05-combined';

export function Form05Template2View({ data }: { data: IForm05 }) {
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
        FORM 5 - ARCHITECTURAL DETAIL DESIGN SUBMISSION LIST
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

  const generalArrangementLayout = [
    {
      checked: data.formFields.checklist1,
      label: 'Furniture Layout',
      comment: data.formFields.comments1,
    },
    {
      checked: data.formFields.checklist2,
      label: 'Shopwindow display',
      comment: data.formFields.comments2,
    },
    { checked: data.formFields.checklist3, label: 'Storage', comment: data.formFields.comments3 },
  ];

  const serviceCounterDesignDetails = [
    {
      checked: data.formFields.checklist4,
      label: 'POS counter assembly blow up details with material/fin specs',
      comment: data.formFields.comments4,
    },
    {
      checked: data.formFields.checklist5,
      label: 'Lighting concept',
      comment: data.formFields.comments5,
    },
  ];

  const renderSubmittalChecklist1 = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        DRAWING SUBMITTAL CHECKLIST
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          1. General Arrangement/Layout
        </Typography>
        <List>
          {generalArrangementLayout.map((item, idx) => (
            <ListItem key={idx} disableGutters sx={{ py: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                <Checkbox checked={item.checked} disabled sx={{ p: 0, mr: 1, mt: '2px' }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    {item.label}
                  </Typography>
                  <Box
                    sx={{
                      mt: 1,
                      px: 1.5,
                      py: 1,
                      borderRadius: 1,
                      bgcolor: '#ffff',
                      color: 'text.secondary',
                      fontSize: 14,
                      border: '1px solid',
                      borderColor: 'divider',
                      minHeight: 32,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {item.comment || <span style={{ color: '#aaa' }}>No comment</span>}
                  </Box>
                </Box>
              </Box>
            </ListItem>
          ))}
        </List>

        <Typography variant="subtitle1" color="text.secondary">
          2. Service Counter design & detail
        </Typography>
        <List>
          {serviceCounterDesignDetails.map((item, idx) => (
            <ListItem key={idx} disableGutters sx={{ py: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                <Checkbox checked={item.checked} disabled sx={{ p: 0, mr: 1, mt: '2px' }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    {item.label}
                  </Typography>
                  <Box
                    sx={{
                      mt: 1,
                      px: 1.5,
                      py: 1,
                      borderRadius: 1,
                      bgcolor: '#ffff',
                      color: 'text.secondary',
                      fontSize: 14,
                      border: '1px solid',
                      borderColor: 'divider',
                      minHeight: 32,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {item.comment || <span style={{ color: '#aaa' }}>No comment</span>}
                  </Box>
                </Box>
              </Box>
            </ListItem>
          ))}
        </List>
      </Stack>
    </Box>
  );

  const interiorFinishes = [
    {
      checked: data.formFields.checklist6,
      label:
        'Built-up wall (self-supporting secondary wall details, large section drawings, fixing and support details)',
      comment: data.formFields.comments6,
    },
    {
      checked: data.formFields.checklist7,
      label:
        'Wall finishes- including blow up sections, junction/interfacing details with different materials',
      comment: data.formFields.comments7,
    },
    {
      checked: data.formFields.checklist8,
      label:
        'any built in wall units/features- full details, top and base fixing details, lighting',
      comment: data.formFields.comments8,
    },
    {
      checked: data.formFields.checklist9,
      label:
        'Waterproofing Details (as applicable for wet areas and unit with outdoor entry point)',
      comment: data.formFields.comments9,
    },
    {
      checked: data.formFields.checklist10,
      label: 'Floor finish and threshold finishes',
      comment: data.formFields.comments10,
    },
    {
      checked: data.formFields.checklist11,
      label: 'Sub-flooring details',
      comment: data.formFields.comments11,
    },
    {
      checked: data.formFields.checklist12,
      label: 'Ceiling finishes including features',
      comment: data.formFields.comments12,
    },
    {
      checked: data.formFields.checklist13,
      label: 'Ceiling levels/ ceiling feature drop levels',
      comment: data.formFields.comments13,
    },
    {
      checked: data.formFields.checklist14,
      label: 'Schedule of finishes',
      comment: data.formFields.comments14,
    },
    {
      checked: data.formFields.checklist15,
      label: 'Schedule of doors',
      comment: data.formFields.comments15,
    },
    {
      checked: data.formFields.checklist16,
      label: 'Branding elements & wall features',
      comment: data.formFields.comments16,
    },
    {
      checked: data.formFields.checklist16,
      label: 'Secondary signage',
      comment: data.formFields.comments16,
    },
  ];

  const ffeIndoorsFurnitureSchedule = [
    {
      checked: data.formFields.checklist17,
      label: 'specification/technical data sheets with supplier information',
      comment: data.formFields.comments17,
    },
    {
      checked: data.formFields.checklist18,
      label: 'photos & references',
      comment: data.formFields.comments18,
    },
    {
      checked: data.formFields.checklist19,
      label: 'Lighting selection for Retail areas, shopwindows/DCZ, Storage',
      comment: data.formFields.comments19,
    },
    {
      checked: data.formFields.checklist20,
      label: 'specification/technical data sheets with supplier information',
      comment: data.formFields.comments20,
    },
    {
      checked: data.formFields.checklist21,
      label: 'samples',
      comment: data.formFields.comments21,
    },
    {
      checked: data.formFields.checklist22,
      label: 'Lighting LUX level REPORT including color temperature',
      comment: data.formFields.comments22,
    },
  ];

  const renderSubmittalChecklist2 = (
    <Box sx={{ p: 2 }}>
      <Typography variant="subtitle1" color="text.secondary">
        3. Interior Finishes
      </Typography>
      <List>
        {interiorFinishes.map((item, idx) => (
          <ListItem key={idx} disableGutters sx={{ py: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
              <Checkbox checked={item.checked} disabled sx={{ p: 0, mr: 1, mt: '2px' }} />
              <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  {item.label}
                </Typography>
                <Box
                  sx={{
                    mt: 1,
                    px: 1.5,
                    py: 1,
                    borderRadius: 1,
                    bgcolor: '#ffff',
                    color: 'text.secondary',
                    fontSize: 14,
                    border: '1px solid',
                    borderColor: 'divider',
                    minHeight: 32,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {item.comment || <span style={{ color: '#aaa' }}>No comment</span>}
                </Box>
              </Box>
            </Box>
          </ListItem>
        ))}
      </List>

      <Typography variant="subtitle1" color="text.secondary">
        4. FF&E Indoors - furniture schedule with:
      </Typography>
      <List>
        {ffeIndoorsFurnitureSchedule.map((item, idx) => (
          <ListItem key={idx} disableGutters sx={{ py: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
              <Checkbox checked={item.checked} disabled sx={{ p: 0, mr: 1, mt: '2px' }} />
              <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  {item.label}
                </Typography>
                <Box
                  sx={{
                    mt: 1,
                    px: 1.5,
                    py: 1,
                    borderRadius: 1,
                    bgcolor: '#ffff',
                    color: 'text.secondary',
                    fontSize: 14,
                    border: '1px solid',
                    borderColor: 'divider',
                    minHeight: 32,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {item.comment || <span style={{ color: '#aaa' }}>No comment</span>}
                </Box>
              </Box>
            </Box>
          </ListItem>
        ))}
      </List>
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
            {/* Section 2: Drawing Submittal Checklist */}
            {renderSubmittalChecklist1}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page1">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />
          {renderHeader}

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
            {/* Section 3 */}
            {renderSubmittalChecklist2}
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
