'use client';

import React from 'react';
import {
  Box,
  Button,
  CardHeader,
  FormControlLabel,
  Checkbox,
  Typography,
  Grid,
  Paper,
  Divider,
  Stack,
  FormGroup,
  TextField,
} from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import form06 from 'src/_mock/_units/GF-09/FORM06.json';

export function Form06TemplateView() {
  const formData = {
    development: form06.tenantDetails.shop,
    area: form06.unitDetails.area,
    unitNumber: form06.unitDetails.unitNumber,
    floor: form06.unitDetails.floor,
    zone: form06.unitDetails.zone,
    category: form06.unitDetails.category,
    subCategory: form06.unitDetails.subCategory,
    checklist1: form06.fields.checklist1,
    checklist2: form06.fields.checklist2,
    checklist3: form06.fields.checklist3,
    checklist4: form06.fields.checklist4,
    checklist5: form06.fields.checklist5,
    checklist6: form06.fields.checklist6,
    checklist7: form06.fields.checklist7,
    checklist8: form06.fields.checklist8,
    checklist9: form06.fields.checklist9,
    checklist10: form06.fields.checklist10,
    checklist11: form06.fields.checklist11,
    checklist12: form06.fields.checklist12,
    checklist13: form06.fields.checklist13,
    checklist14: form06.fields.checklist14,
    checklist15: form06.fields.checklist15,
    checklist16: form06.fields.checklist16,
    checklist17: form06.fields.checklist17,
    checklist18: form06.fields.checklist18,
    checklist19: form06.fields.checklist19,
    checklist20: form06.fields.checklist20,
    checklist21: form06.fields.checklist21,
    checklist22: form06.fields.checklist22,
    checklist23: form06.fields.checklist23,
    checklist24: form06.fields.checklist24,
    checklist25: form06.fields.checklist25,
    checklist26: form06.fields.checklist26,
    checklist27: form06.fields.checklist27,
    checklist28: form06.fields.checklist28,
    checklist29: form06.fields.checklist29,
    checklist30: form06.fields.checklist30,
    checklist31: form06.fields.checklist31,
    checklist32: form06.fields.checklist32,
    checklist33: form06.fields.checklist33,
    checklist34: form06.fields.checklist34,
    checklist35: form06.fields.checklist35,
    checklist36: form06.fields.checklist36,
    checklist37: form06.fields.checklist37,
    checklist38: form06.fields.checklist38,
    checklist39: form06.fields.checklist39,
    checklist40: form06.fields.checklist40,
    rddComments: form06.fields.rddComments,
    tarApprovalDate: form06.fields.tarApprovalDate,
  };

  const downloadPDF = async () => {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const page3 = document.getElementById('page3');

    if (!page1 || !page2 || !page3) {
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
      pdf.save('download.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate the PDF.');
    }
  };

  const renderFormTitle = (
    <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
      FORM 06 - MEP DETAIL DESIGN SUBMISSION LIST
    </Typography>
  );

  const renderLease = (
    <Paper variant="outlined">
      <CardHeader title="TENANCY LOCATION" subheader="Development and Unit Information" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold">Development</Typography>
          <Typography>{formData.development}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Area (sqm)</Typography>
            <Typography>{formData.area}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Number</Typography>
            <Typography>{formData.unitNumber}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Floor</Typography>
            <Typography>{formData.floor}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Zone</Typography>
            <Typography>{formData.zone}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Category</Typography>
            <Typography>{formData.category}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Sub-Category</Typography>
            <Typography>{formData.subCategory}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderSubmittalChecklist1 = (
    <Paper variant="outlined">
      <CardHeader title="Submittal Checklist" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Conditions:
        </Typography>
        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          <ul>
            <li>
              1. Minimum requirements as indicated by an asterisk (*) for a submission to be
              accepted as per Lease.
            </li>
            <li>2. All changes on revised submission to be highlighted.</li>
            <li>3. Please see attached addendum to consider in submitting the design</li>
          </ul>
        </Typography>

        <Divider />

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          Note: Following are mandatory DESIGN CHECKLIST to be ticked with ALL applicable drawings
          submitted in the package. Only COMPLETE submission will be accepted for review. Please
          ensure to re-check for any missing details before sending the file/submission package to
          avoid rejection and delays due to non-compliance.
        </Typography>

        <Divider />

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist1} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  1 Set of all drawings soft copy in PDF format
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist2} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  1 Set of Arch. Drawings
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist3} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  All Drawings are fully dimensioned (metric) with grid lines
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist4} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Line shops and restaurants use: 1/50 scale
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist5} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Anchors and mini-majors : 1/100 scale
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist6} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Drawings are clearly referenced
                </Typography>
              }
              disabled
            />
          </Stack>
        </FormGroup>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Common drawings required for all unit
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist7} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Coordinated Reflected Ceiling Layout (incl. all above ceiling layout)
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist8} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Small Power Layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist9} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Lighting layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist10} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Power Load Distribution Schedule*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist11} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Power Single Line diagram*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist12} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Emergency Lighting Layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist13} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Telephone and Data layout *
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist14} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Fire Alarm Layout - below & above ceiling*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist15} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Fire alarm schematic
                </Typography>
              }
              disabled
            />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderSubmittalChecklist2 = (
    <Paper variant="outlined">
      <Stack spacing={3} sx={{ p: 3 }}>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist16} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Firefighting Layout - below & above ceiling *
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist17} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  HVAC Layout* including FCU/AHU chilled water ducting
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist18} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Heat Load Calculation*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist19} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Water Piping layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist20} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Drainage Piping layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist21} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Others
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist22} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  TVR (Form 07)* (if any)
                </Typography>
              }
              disabled
            />
          </Stack>
        </FormGroup>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          For F&B/Café Units (in addition to above)
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist23} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Heat Load for kitchen*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist24} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Kitchen hood drawing and calculations*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist25} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Ventilation layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist26} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Ventilation Schematic Diagram*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist27} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Kitchen hood fire suppression system layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist28} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  LPG Piping distribution layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist29} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Kitchen equipment layout*
                </Typography>
              }
              disabled
            />
          </Stack>
        </FormGroup>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Roof Access units and Anchors units only (in addition to above)
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist30} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Chilled water piping layout inside unit *
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist31} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Essential Power/ Central Battery system Layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist32} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Roof small power layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist33} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Roof HVAC Layout* (ducting and chilled water)
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist34} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Smoke extract distribution layout*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist35} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Security/CCTV/PAVA System Layout
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist36} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  HVAC Equipment selections*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist37} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Electrical Equipment technical details
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist38} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Firefighting Equipment technical specs submissions
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist39} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Fire Alarm Equipment technical specs submissions*
                </Typography>
              }
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist40} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Others
                </Typography>
              }
              disabled
            />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderRDDComments = (
    <Paper variant="outlined">
      <CardHeader title="RDD Comments/ Review Status" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <TextField multiline rows={5} disabled value={formData.rddComments} />
      </Stack>
    </Paper>
  );

  const renderTARRequest = (
    <Paper variant="outlined">
      <CardHeader title="SUBMITTED BY" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Tenant Authorized Representative(TAR)
            </Typography>
            <Typography>WAEL ALMADANI</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Designation
            </Typography>
            <Typography>Project Manager</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.tarApprovalDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  return (
    <>
      {/* Page 1 */}
      <Box p={4} id="page1">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderFormTitle}
            {renderLease}
            {renderSubmittalChecklist1}
          </Stack>
        </Paper>
      </Box>

      {/* Page 2 */}
      <Box p={4} id="page2">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderSubmittalChecklist2}
          </Stack>
        </Paper>
      </Box>

      {/* Page 3 */}
      <Box p={4} id="page3">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderRDDComments}
            {renderTARRequest}
          </Stack>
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
