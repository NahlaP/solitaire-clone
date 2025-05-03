'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  CardHeader,
  FormControl,
  FormControlLabel,
  FormGroup,
  Typography,
  Grid,
  Paper,
  Divider,
  Stack,
  TextField,
} from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import form05 from 'src/_mock/_units/GF-09/FORM05.json';

export function Form05TemplateView() {
  const formData = {
    development: form05.tenantDetails.shop,
    area: form05.unitDetails.area,
    unitNumber: form05.unitDetails.unitNumber,
    floor: form05.unitDetails.floor,
    zone: form05.unitDetails.zone,
    category: form05.unitDetails.category,
    subCategory: form05.unitDetails.subCategory,
    checklist1: form05.fields.checklist1,
    checklist2: form05.fields.checklist2,
    checklist3: form05.fields.checklist3,
    checklist4: form05.fields.checklist4,
    checklist5: form05.fields.checklist5,
    checklist6: form05.fields.checklist6,
    checklist7: form05.fields.checklist7,
    checklist8: form05.fields.checklist8,
    checklist9: form05.fields.checklist9,
    checklist10: form05.fields.checklist10,
    checklist11: form05.fields.checklist11,
    checklist12: form05.fields.checklist12,
    checklist13: form05.fields.checklist13,
    checklist14: form05.fields.checklist14,
    checklist15: form05.fields.checklist15,
    checklist16: form05.fields.checklist16,
    checklist17: form05.fields.checklist17,
    checklist18: form05.fields.checklist18,
    checklist19: form05.fields.checklist19,
    checklist20: form05.fields.checklist20,
    checklist21: form05.fields.checklist21,
    checklist22: form05.fields.checklist22,
    checklist23: form05.fields.checklist23,
    checklist24: form05.fields.checklist24,
    checklist25: form05.fields.checklist25,
    checklist26: form05.fields.checklist26,
    checklist27: form05.fields.checklist27,
    checklist28: form05.fields.checklist28,
    checklist29: form05.fields.checklist29,
    checklist30: form05.fields.checklist30,
    checklist31: form05.fields.checklist31,
    checklist32: form05.fields.checklist32,
    checklist33: form05.fields.checklist33,
    checklist34: form05.fields.checklist34,
    checklist35: form05.fields.checklist35,
    checklist36: form05.fields.checklist36,
    checklist37: form05.fields.checklist37,
    checklist38: form05.fields.checklist38,
    checklist39: form05.fields.checklist39,
    checklist40: form05.fields.checklist40,
    comments1: form05.fields.comments1,
    comments2: form05.fields.comments2,
    comments3: form05.fields.comments3,
    comments4: form05.fields.comments4,
    comments5: form05.fields.comments5,
    comments6: form05.fields.comments6,
    comments7: form05.fields.comments7,
    comments8: form05.fields.comments8,
    comments9: form05.fields.comments9,
    comments10: form05.fields.comments10,
    comments11: form05.fields.comments11,
    comments12: form05.fields.comments12,
    comments13: form05.fields.comments13,
    comments14: form05.fields.comments14,
    comments15: form05.fields.comments15,
    comments16: form05.fields.comments16,
    comments17: form05.fields.comments17,
    comments18: form05.fields.comments18,
    comments19: form05.fields.comments19,
    comments20: form05.fields.comments20,
    comments21: form05.fields.comments21,
    comments22: form05.fields.comments22,
    comments23: form05.fields.comments23,
    comments24: form05.fields.comments24,
    comments25: form05.fields.comments25,
    comments26: form05.fields.comments26,
    comments27: form05.fields.comments27,
    comments28: form05.fields.comments28,
    comments29: form05.fields.comments29,
    comments30: form05.fields.comments30,
    comments31: form05.fields.comments31,
    comments32: form05.fields.comments32,
    comments33: form05.fields.comments33,
    comments34: form05.fields.comments34,
    comments35: form05.fields.comments35,
    comments36: form05.fields.comments36,
    comments37: form05.fields.comments37,
    comments38: form05.fields.comments38,
    comments39: form05.fields.comments39,
    comments40: form05.fields.comments40,
    checklist41: form05.fields.checklist41,
    checklist42: form05.fields.checklist42,
    checklist43: form05.fields.checklist43,
    checklist44: form05.fields.checklist44,
    checklist45: form05.fields.checklist45,
    checklist46: form05.fields.checklist46,
    checklist47: form05.fields.checklist47,
    checklist48: form05.fields.checklist48,
    checklist49: form05.fields.checklist49,
    checklist50: form05.fields.checklist50,
    checklist51: form05.fields.checklist51,
    checklist52: form05.fields.checklist52,
    checklist53: form05.fields.checklist53,
    checklist54: form05.fields.checklist54,
    checklist55: form05.fields.checklist55,
    checklist56: form05.fields.checklist56,
    checklist57: form05.fields.checklist57,
    checklist58: form05.fields.checklist58,
    checklist59: form05.fields.checklist59,
    checklist60: form05.fields.checklist60,
    checklist61: form05.fields.checklist61,
    rddComments: form05.fields.rddComments,
    tarApprovalDate: form05.fields.tarApprovalDate,
  };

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

  const renderFormTitle = (
    <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
      FORM 05 - ARCHITECTURAL DETAIL DESIGN SUBMISSION LIST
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
      <CardHeader title="DRAWING SUBMITTAL CHECKLIST" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          1. General Arrangement/Layout
        </Typography>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist1} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Furniture Layout
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments1}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist2} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Shopwindow display
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments2}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist3} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Storage
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments3}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
          </Stack>
        </FormGroup>

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          2. Service Counter design & detail
        </Typography>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist4} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  POS counter assembly blow up details with material/fin specs
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments4}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist5} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Lighting concept
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments5}
              label="Comments/Remarks"
              multiline
              rows={1}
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
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          3. Interior Finishes
        </Typography>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist6} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Built-up wall (self-supporting secondary wall details, large section drawings,
                  fixing and support details)
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments6}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist7} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Wall finishes- including blow up sections, junction/interfacing details with
                  different materials
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments7}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist8} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  any built in wall units/features- full details, top and base fixing details,
                  lighting
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments8}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist9} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Waterproofing Details (as applicable for wet areas and unit with outdoor entry
                  point)
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments9}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist10} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Floor finish and threshold finishes
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments10}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist11} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Sub-flooring details
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments11}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist12} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Ceiling finishes including features
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments12}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist13} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Ceiling levels/ ceiling feature drop levels
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments13}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist14} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Schedule of finishes
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments14}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist15} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Schedule of doors
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments15}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist16} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Branding elements & wall features
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments16}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist17} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Secondary signage
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments17}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderSubmittalChecklist3 = (
    <Paper variant="outlined">
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          4. FF&E Indoors - furniture schedule with:
        </Typography>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist18} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  specification/technical data sheets with supplier information
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments18}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist19} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  photos & references
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments19}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist20} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Lighting selection for Retail areas, shopwindows/DCZ, Storage
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments20}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist21} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  specification/technical data sheets with supplier information
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments21}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist22} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  samples
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments22}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist23} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Lighting LUX level REPORT including color temperature
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments23}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
          </Stack>
        </FormGroup>

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          5. Shopfront, Window Display, Design Control Zone
        </Typography>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist24} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Type of closure, fixing and support details
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments24}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist25} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  lighting selection, layout and specification
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments25}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist26} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  photos & references
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments26}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist27} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Lighting selection for shop windows, design control zones
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments27}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist28} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  specification/technical data sheets with supplier information
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments28}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist29} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  samples
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments29}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist30} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Lighting LUX level REPORT including color temperature
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments30}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderSubmittalChecklist4 = (
    <Paper variant="outlined">
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          6. Signage (4 types)-Shopfront signage design (English&Arabic, Logo) with:
        </Typography>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist31} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  signage details and specifications
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments31}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist32} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  installation, fixing, mounting details
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments32}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist33} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  full scale mock up print/template required on site for review
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments33}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist34} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  illuminated sample letter
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments34}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
          </Stack>
        </FormGroup>

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          7. Interfacing Details
        </Typography>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist35} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Threshold
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments35}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist36} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Floor junction details
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments36}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist37} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Secondary wall liner
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments37}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist38} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Ceiling levels and support details
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments38}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist39} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Sub flooring details (to follow landlord standard details)
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments39}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist40} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Structural if required
                </Typography>
              }
              disabled
            />
            <TextField
              value={formData.comments40}
              label="Comments/Remarks"
              multiline
              rows={1}
              disabled
            />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderSubmittalChecklistA = (
    <Paper variant="outlined">
      <CardHeader title="Drawing Submittal Checklist" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          Note:
        </Typography>
        <Typography variant="subtitle2" sx={{ textAlign: 'justify' }}>
          Following are mandatory DESIGN CHECKLIST to be ticked with ALL applicable drawings
          submitted as part the submission package along with the attached FORM 5 - Architectural
          Final Design Submission List. Only COMPLETE submission will be accepted for review. Please
          ensure to re-check for any missing details before sending the file/submission package to
          avoid rejection and delays in approval process due to non-compliance.
        </Typography>

        <Divider />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Checklist
        </Typography>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist41} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  A. 1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist42} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  B. All Drawings are fully dimensioned (metric)
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist43} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  C. All Drawings are fully referenced in English
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist44} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  D. Line shops and restaurants use: 1/50 scale
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist45} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  E. Materials are clearly referenced on drawings. Sample Board does not exceed
                  50cmx35cm (use more than 1 if required)
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist46} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  F. Actual materials sample to be included submit 1 Set
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist47} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  G. Names of actual manufactures to be included
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist48} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  H. Structural & Services Assessment
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist49} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  I. Tenant Variation Request (TVR) if any
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist50} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  J. Furniture layout plan with merchandising & services* (DB & FACP) 1:50 scale*
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist51} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  K. Flooring Plan* 1:50 scale (except anchors)*
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist52} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  L. Reflected Ceiling Plan with lighting and AC Diffuser, smoke detectors,
                  sprinklers, speakers - 1:50 scale*
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderSubmittalChecklistB = (
    <Paper variant="outlined">
      <Stack spacing={3} sx={{ p: 3 }}>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.checklist53} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  M. Interior section elevations (all) - 1:50 scale
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist54} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  N. Full details in large scale drawings (junction details, termination details,
                  fixing and support details) for walls, sub-flooring, flooring, joinery items,
                  ceiling/ceiling features, information on menu if applicable, branding details,
                  etc.
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist55} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  O. Shopfront workshop drawings- including SIGNAGE installation details & interface
                  details with Landlord finishes-1:20 scale
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist56} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  P. Signage package (interior, shopfront & exterior) including package for
                  submittal to statutory Authorities for approval - 1:20 scale.
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist57} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Q. Shopfront sections (at least 1 through entrance and 1 through window display) -
                  1:50 scale
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist58} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  R. Updated Shopfront - 3D Image in color Material sample board - maximum 50cm x 35
                  cm*
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist59} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  S. Schedule of material finishes as referenced in the drawings*, structural
                  calculations for special requirements, glazing, heavy equipment, safe, etc.
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist60} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  T. Updated Interior - 3D Images
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.checklist61} />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  U. Interior Furniture and texture details
                </Typography>
              }
              disabled
            />
            <TextField label="Comments/Remarks" multiline rows={1} disabled />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderConfirmation = (
    <Paper variant="outlined">
      <CardHeader title="SUBMITTED BY" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Tenant Authorized Representative(TAR)
            </Typography>
            <Typography>Nancy Azzi</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Designation
            </Typography>
            <Typography>Design Supervisor</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography>{formData.tarApprovalDate}</Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderRDDComments = (
    <Paper variant="outlined">
      <CardHeader title="RDD COMMENTS/ REVIEW STATUS" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <TextField value={formData.rddComments} multiline rows={4} disabled />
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
            {renderSubmittalChecklist3}
          </Stack>
        </Paper>
      </Box>

      {/* Page 4 */}
      <Box p={4} id="page4">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderSubmittalChecklist4}
          </Stack>
        </Paper>
      </Box>

      {/* Page 5 */}
      <Box p={4} id="page5">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderSubmittalChecklistA}
          </Stack>
        </Paper>
      </Box>

      {/* Page 6 */}
      <Box p={4} id="page6">
        <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
          <Stack spacing={{ xs: 3, md: 5 }}>
            <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
            {renderSubmittalChecklistB}
            {renderConfirmation}
            {renderRDDComments}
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
