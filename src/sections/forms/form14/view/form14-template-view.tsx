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
import { IForm14 } from 'src/types/forms/form14';
import {
  getFireAlarmsSystemChecklist1,
  getFireAlarmsSystemChecklist2,
  getFireFightingSystemChecklist1,
  getFireFightingSystemChecklist2,
  getHvacChecklist,
  getPowerAndLightingChecklist,
  getLpgChecklist,
  getPlumbingAndDrainageChecklist,
  getGeneralItemsChecklist,
  getRoofWorksChecklist,
} from './form14-checklist-data';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

export function Form14TemplateView({ data }: { data: IForm14 }) {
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
    const page6 = document.getElementById('page6');
    const page7 = document.getElementById('page7');

    if (!page1 || !page2 || !page3 || !page4 || !page5 || !page6 || !page7) {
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
      await renderPageToPDF(page6, false);
      await renderPageToPDF(page7, false);

      pdf.save('download.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate the PDF.');
    }
  };

  const fireAlarmsSystemChecklist1 = getFireAlarmsSystemChecklist1(data);
  const fireAlarmsSystemChecklist2 = getFireAlarmsSystemChecklist2(data);
  const fireFightingSystemChecklist1 = getFireFightingSystemChecklist1(data);
  const fireFightingSystemChecklist2 = getFireFightingSystemChecklist2(data);
  const hvacChecklist = getHvacChecklist(data);
  const powerAndLightingChecklist = getPowerAndLightingChecklist(data);
  const lpgChecklist = getLpgChecklist(data);
  const plumbingAndDrainageChecklist = getPlumbingAndDrainageChecklist(data);
  const generalItemsChecklist = getGeneralItemsChecklist(data);
  const roofWorksChecklist = getRoofWorksChecklist(data);

  const renderHeader = (
    <Box sx={{ mb: 4, textAlign: 'center' }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        FORM 14 - MEP INSPECTION REPORT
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
        MEP Inspection Checklist
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          Fire Alarm System
        </Typography>
        <List>
          {fireAlarmsSystemChecklist1.map((item, idx) => (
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
        <List>
          {fireAlarmsSystemChecklist2.map((item, idx) => (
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
          Fire Fighting System
        </Typography>
        <List>
          {fireFightingSystemChecklist1.map((item, idx) => (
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
          {fireFightingSystemChecklist2.map((item, idx) => (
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
          HVAC/ Louvers
        </Typography>
        <List>
          {hvacChecklist.map((item, idx) => (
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
          Power and Lighting
        </Typography>
        <List>
          {powerAndLightingChecklist.map((item, idx) => (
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
          LPG
        </Typography>
        <List>
          {lpgChecklist.map((item, idx) => (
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
          Plumbing and Drainage
        </Typography>
        <List>
          {plumbingAndDrainageChecklist.map((item, idx) => (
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
          General Items
        </Typography>
        <List>
          {generalItemsChecklist.map((item, idx) => (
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
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          Roof Works
        </Typography>
        <List>
          {roofWorksChecklist.map((item, idx) => (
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
            {renderSubmittalChecklist2}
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
            {renderSubmittalChecklist3}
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
            {renderSubmittalChecklist4}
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
            {renderSubmittalChecklist5}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page6">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '4', mb: 5 }}>
            {/* Section 3 */}
            {renderSubmittalChecklist6}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page7">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '4', mb: 5 }}>
            {/* Section 3 */}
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
