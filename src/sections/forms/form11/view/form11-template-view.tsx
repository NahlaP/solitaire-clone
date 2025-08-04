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
import { IForm11 } from 'src/types/forms/form11';
import {
  getGeneralChecklist,
  getPowerAndLightingChecklist1,
  getPowerAndLightingChecklist2,
  getFireAlarmChecklist1,
  getFireAlarmChecklist2,
  getCommunicationsChecklist,
  getFireFightingSystemChecklist,
  getHvacChecklist1,
  getHvacChecklist2,
  getWaterSupplyChecklist,
  getTestingCertificatesChecklist,
} from './form11-checklist-data';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

export function Form11TemplateView({ data }: { data: IForm11 }) {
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

    if (!page1 || !page2 || !page3 || !page4 || !page5 || !page6) {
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

      pdf.save('download.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate the PDF.');
    }
  };

  const generalChecklist = getGeneralChecklist(data);
  const powerAndLightingChecklist1 = getPowerAndLightingChecklist1(data);
  const powerAndLightingChecklist2 = getPowerAndLightingChecklist2(data);
  const fireAlarmChecklist1 = getFireAlarmChecklist1(data);
  const fireAlarmChecklist2 = getFireAlarmChecklist2(data);
  const communicationsChecklist = getCommunicationsChecklist(data);
  const fireFightingSystemChecklist = getFireFightingSystemChecklist(data);
  const hvacChecklist1 = getHvacChecklist1(data);
  const hvacChecklist2 = getHvacChecklist2(data);
  const waterSupplyChecklist = getWaterSupplyChecklist(data);
  const testingCertificatesChecklist = getTestingCertificatesChecklist(data);

  const renderHeader = (
    <Box sx={{ mb: 4, textAlign: 'center' }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        FORM 11 - MEP 1ST FIX CEILING CLOSURE INSPECTION REPORT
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

  const renderGeneralChecklist = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        CHECKLIST
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          General
        </Typography>
        <List>
          {generalChecklist.map((item, idx) => (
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

  const renderPowerAndLightingChecklist1 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          Power, Lighting & Emergency Lighting
        </Typography>
        <List>
          {powerAndLightingChecklist1.map((item, idx) => (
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

  const renderPowerAndLightingChecklist2 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <List>
          {powerAndLightingChecklist2.map((item, idx) => (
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

  const renderFireAlarmChecklist1 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          Fire Alarm
        </Typography>
        <List>
          {fireAlarmChecklist1.map((item, idx) => (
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

  const renderFireAlarmChecklist2 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <List>
          {fireAlarmChecklist2.map((item, idx) => (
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

  const renderCommunicationsChecklist = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          CCTV, BGM, Telephone, Data & WIFI
        </Typography>
        <List>
          {communicationsChecklist.map((item, idx) => (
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

  const renderFireFightingSystemChecklist = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          Fire Fighting
        </Typography>
        <List>
          {fireFightingSystemChecklist.map((item, idx) => (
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

  const renderHvacChecklist1 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          HVAC
        </Typography>
        <List>
          {hvacChecklist1.map((item, idx) => (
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

  const renderHvacChecklist2 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <List>
          {hvacChecklist2.map((item, idx) => (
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

  const renderWaterSupplyChecklist = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          Water Supply
        </Typography>
        <List>
          {waterSupplyChecklist.map((item, idx) => (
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

  const renderTestingCertificatesChecklist = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" color="text.secondary">
          Testing Certificates
        </Typography>
        <List>
          {testingCertificatesChecklist.map((item, idx) => (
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
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 5 }}>
            {/* Section 1: Tenancy Location */}
            {renderLease}
            {/* Section 2 */}
            {renderGeneralChecklist}
            {renderPowerAndLightingChecklist1}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page2">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 5 }}>
            {/* Section 3 */}
            {renderPowerAndLightingChecklist2}
            {renderFireAlarmChecklist1}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page3">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 5 }}>
            {/* Section 4 */}
            {renderFireAlarmChecklist2}
            {renderCommunicationsChecklist}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page4">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 5 }}>
            {/* Section 4 */}
            {renderFireFightingSystemChecklist}
            {renderHvacChecklist1}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page5">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 5 }}>
            {/* Section 4 */}
            {renderHvacChecklist2}
            {renderWaterSupplyChecklist}
            {renderTestingCertificatesChecklist}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page6">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 5 }}>
            {/* Section 4 */}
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
