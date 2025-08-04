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
import {
  getGeneralArrangementLayout,
  getServiceCounterDesignDetails,
  getInteriorFinishes1,
  getInteriorFinishes2,
  getffeIndoorsFurnitureSchedule,
  getshopfrontWindowDisplayDesignControlZone,
  getShopfrontSignageDesign,
  getInterfacingDetails,
  getDrawingSubmittalChecklist,
} from './form05-checklist-data';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

export function Form05Template2View({ data }: { data: IForm05 }) {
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
    const page3 = document.getElementById('page3');
    const page4 = document.getElementById('page4');
    const page5 = document.getElementById('page5');

    if (!page1 || !page2 || !page3 || !page4 || !page5) {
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
      await renderPageToPDF(page3, false);
      await renderPageToPDF(page4, false);
      await renderPageToPDF(page5, false);

      pdf.save('download.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate the PDF.');
    }
  };

  const generalArrangementLayout = getGeneralArrangementLayout(data);
  const serviceCounterDesignDetails = getServiceCounterDesignDetails(data);
  const interiorFinishes1 = getInteriorFinishes1(data);
  const interiorFinishes2 = getInteriorFinishes2(data);
  const ffeIndoorsFurnitureSchedule = getffeIndoorsFurnitureSchedule(data);
  const shopfrontWindowDisplayDesignControlZone = getshopfrontWindowDisplayDesignControlZone(data);
  const shopfrontSignageDesign = getShopfrontSignageDesign(data);
  const interfacingDetails = getInterfacingDetails(data);
  const drawingSubmittalChecklist = getDrawingSubmittalChecklist(data);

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

  const renderSubmittalChecklist2 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          3. Interior Finishes
        </Typography>
        <List>
          {interiorFinishes1.map((item, idx) => (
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

  const renderSubmittalChecklist3 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <List>
          {interiorFinishes2.map((item, idx) => (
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
      </Stack>
    </Box>
  );

  const renderSubmittalChecklist4 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          5. Shopfront, Window Display, Design Control Zone
        </Typography>
        <List>
          {shopfrontWindowDisplayDesignControlZone.map((item, idx) => (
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
          6. Signage (4 types)-Shopfront signage design (English&Arabic, Logo) with:
        </Typography>
        <List>
          {shopfrontSignageDesign.map((item, idx) => (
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

  const renderSubmittalChecklist5 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          7. Interfacing Details
        </Typography>
        <List>
          {interfacingDetails.map((item, idx) => (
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

  const renderSubmittalChecklist6 = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        DRAWING SUBMITTAL CHECKLIST
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Stack spacing={2}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          Note:
        </Typography>
        <Typography variant="subtitle2" sx={{ color: 'text.primary', textAlign: 'justify' }}>
          Following are mandatory DESIGN CHECKLIST to be ticked with ALL applicable drawings
          submitted as part the submission package along with the attached FORM 5 - Architectural
          Final Design Submission List. Only COMPLETE submission will be accepted for review. Please
          ensure to re-check for any missing details before sending the file/submission package to
          avoid rejection and delays in approval process due to non-compliance.
        </Typography>
        <Divider />
        <Typography variant="subtitle1" color="text.secondary">
          Checklist
        </Typography>
        <List>
          {drawingSubmittalChecklist.map((item, idx) => (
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
            {/* Section 2: Drawing Submittal Checklist */}
            {renderSubmittalChecklist1}
            {renderSubmittalChecklist2}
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
            {renderSubmittalChecklist3}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page3">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
            {/* Section 3 */}
            {renderSubmittalChecklist4}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page4">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
            {/* Section 3 */}
            {renderSubmittalChecklist5}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page5">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
            {/* Section 3 */}
            {renderSubmittalChecklist6}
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
