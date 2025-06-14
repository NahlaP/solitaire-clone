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

import form08 from 'src/_mock/_units/GF-09/FORM08.json';

export function Form08TemplateView() {
  const formData = {
    development: form08.tenantDetails.shop,
    area: form08.unitDetails.area,
    unitNumber: form08.unitDetails.unitNumber,
    floor: form08.unitDetails.floor,
    zone: form08.unitDetails.zone,
    category: form08.unitDetails.category,
    subCategory: form08.unitDetails.subCategory,
    civilChecklist1: form08.fields.civilChecklist1,
    civilChecklist2: form08.fields.civilChecklist2,
    civilChecklist3: form08.fields.civilChecklist3,
    civilChecklist4: form08.fields.civilChecklist4,
    civilChecklist5: form08.fields.civilChecklist5,
    civilChecklist6: form08.fields.civilChecklist6,
    civilChecklist7: form08.fields.civilChecklist7,
    civilChecklist8: form08.fields.civilChecklist8,
    civilChecklist9: form08.fields.civilChecklist9,
    civilChecklist10: form08.fields.civilChecklist10,
    civilChecklist11: form08.fields.civilChecklist11,
    civilChecklist12: form08.fields.civilChecklist12,
    civilChecklist13: form08.fields.civilChecklist13,
    civilComments1: form08.fields.civilComments1,
    civilComments2: form08.fields.civilComments2,
    civilComments3: form08.fields.civilComments3,
    civilComments4: form08.fields.civilComments4,
    civilComments5: form08.fields.civilComments5,
    civilComments6: form08.fields.civilComments6,
    civilComments7: form08.fields.civilComments7,
    civilComments8: form08.fields.civilComments8,
    civilComments9: form08.fields.civilComments9,
    civilComments10: form08.fields.civilComments10,
    civilComments11: form08.fields.civilComments11,
    civilComments12: form08.fields.civilComments12,
    civilComments13: form08.fields.civilComments13,
    fireSafetyChecklist1: form08.fields.fireSafetyChecklist1,
    fireSafetyChecklist2: form08.fields.fireSafetyChecklist2,
    fireSafetyChecklist3: form08.fields.fireSafetyChecklist3,
    fireSafetyChecklist4: form08.fields.fireSafetyChecklist4,
    fireSafetyChecklist5: form08.fields.fireSafetyChecklist5,
    fireSafetyChecklist6: form08.fields.fireSafetyChecklist6,
    fireSafetyChecklist7: form08.fields.fireSafetyChecklist7,
    fireSafetyChecklist8: form08.fields.fireSafetyChecklist8,
    fireSafetyChecklist9: form08.fields.fireSafetyChecklist9,
    fireSafetyChecklist10: form08.fields.fireSafetyChecklist10,
    fireSafetyComments1: form08.fields.fireSafetyComments1,
    fireSafetyComments2: form08.fields.fireSafetyComments2,
    fireSafetyComments3: form08.fields.fireSafetyComments3,
    fireSafetyComments4: form08.fields.fireSafetyComments4,
    fireSafetyComments5: form08.fields.fireSafetyComments5,
    fireSafetyComments6: form08.fields.fireSafetyComments6,
    fireSafetyComments7: form08.fields.fireSafetyComments7,
    fireSafetyComments8: form08.fields.fireSafetyComments8,
    fireSafetyComments9: form08.fields.fireSafetyComments9,
    fireSafetyComments10: form08.fields.fireSafetyComments10,
    mechanicalChecklist1: form08.fields.mechanicalChecklist1,
    mechanicalChecklist2: form08.fields.mechanicalChecklist2,
    mechanicalChecklist3: form08.fields.mechanicalChecklist3,
    mechanicalChecklist4: form08.fields.mechanicalChecklist4,
    mechanicalChecklist5: form08.fields.mechanicalChecklist5,
    mechanicalChecklist6: form08.fields.mechanicalChecklist6,
    mechanicalComments1: form08.fields.mechanicalComments1,
    mechanicalComments2: form08.fields.mechanicalComments2,
    mechanicalComments3: form08.fields.mechanicalComments3,
    mechanicalComments4: form08.fields.mechanicalComments4,
    mechanicalComments5: form08.fields.mechanicalComments5,
    mechanicalComments6: form08.fields.mechanicalComments6,
    electricalChecklist1: form08.fields.electricalChecklist1,
    electricalChecklist2: form08.fields.electricalChecklist2,
    electricalChecklist3: form08.fields.electricalChecklist3,
    electricalChecklist4: form08.fields.electricalChecklist4,
    electricalChecklist5: form08.fields.electricalChecklist5,
    electricalComments1: form08.fields.electricalComments1,
    electricalComments2: form08.fields.electricalComments2,
    electricalComments3: form08.fields.electricalComments3,
    electricalComments4: form08.fields.electricalComments4,
    electricalComments5: form08.fields.electricalComments5,
    plumbingChecklist1: form08.fields.plumbingChecklist1,
    plumbingChecklist2: form08.fields.plumbingChecklist2,
    plumbingChecklist3: form08.fields.plumbingChecklist3,
    plumbingChecklist4: form08.fields.plumbingChecklist4,
    plumbingChecklist5: form08.fields.plumbingChecklist5,
    plumbingChecklist6: form08.fields.plumbingChecklist6,
    plumbingChecklist7: form08.fields.plumbingChecklist7,
    plumbingComments1: form08.fields.plumbingComments1,
    plumbingComments2: form08.fields.plumbingComments2,
    plumbingComments3: form08.fields.plumbingComments3,
    plumbingComments4: form08.fields.plumbingComments4,
    plumbingComments5: form08.fields.plumbingComments5,
    plumbingComments6: form08.fields.plumbingComments6,
    plumbingComments7: form08.fields.plumbingComments7,
    othersChecklist1: form08.fields.othersChecklist1,
    othersChecklist2: form08.fields.othersChecklist2,
    othersChecklist3: form08.fields.othersChecklist3,
    othersComments1: form08.fields.othersComments1,
    othersComments2: form08.fields.othersComments2,
    othersComments3: form08.fields.othersComments3,
    tarDesignation: form08.fields.tarDesignation,
    tarConfirmationDate: form08.fields.tarConfirmationDate,
    rddDesignation: form08.fields.rddDesignation,
    rddConfirmationDate: form08.fields.rddConfirmationDate,
  };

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

  const renderFormTitle = (
    <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
      FORM 08 - UNIT HANDOVER CHECKLIST RECORD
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

  const renderHandoverChecklist1 = (
    <Paper variant="outlined">
      <CardHeader
        title="HANDOVER CHECKLIST OF LANDLORD PROVISIONS TO TENANT"
        subheader="Please check applicable Provisions"
      />
      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Civil
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist1} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  1. Columns
                </Typography>
              }
            />
            <TextField value={formData.civilComments1} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist2} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  2. Demise Pier
                </Typography>
              }
            />
            <TextField value={formData.civilComments2} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist3} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  3. Ceiling; Post-Tension markings
                </Typography>
              }
            />
            <TextField value={formData.civilComments3} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist4} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  4. Flooring; SS Transition Strip At Demise Line
                </Typography>
              }
            />
            <TextField value={formData.civilComments4} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist5} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  Expansion Joint Sealed
                </Typography>
              }
            />
            <TextField value={formData.civilComments5} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist6} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  6. Floor, Walls, Ceiling Penetrations Closed; Fire-Stop
                </Typography>
              }
            />
            <TextField value={formData.civilComments6} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist7} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  7. Walls sealed to demising pier shopfront
                </Typography>
              }
            />
            <TextField value={formData.civilComments7} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist8} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  8. Establish line of mall bulkhead ceiling frame with gypsum upstand along with
                  shopfront demise line
                </Typography>
              }
            />
            <TextField value={formData.civilComments8} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist9} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  9. Demise wall for cinema screens and branding
                </Typography>
              }
            />
            <TextField value={formData.civilComments9} multiline rows={1} disabled />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderHandoverChecklist2 = (
    <Paper variant="outlined">
      <Stack spacing={3} sx={{ p: 3 }}>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist10} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  10. Service Lift
                </Typography>
              }
            />
            <TextField value={formData.civilComments10} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist11} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  11. BOH Service Door and Ironmongery Installed
                </Typography>
              }
            />
            <TextField value={formData.civilComments11} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist12} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  12. Roof Plinth
                </Typography>
              }
            />
            <TextField value={formData.civilComments12} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.civilChecklist13} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  13. Others:
                </Typography>
              }
            />
            <TextField value={formData.civilComments13} multiline rows={1} disabled />
          </Stack>
        </FormGroup>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Fire Life Safety
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist1} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  1. Fire Alarm IFU
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments1} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist2} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  2. Sprinkler Stub-out with Sealant
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments2} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist3} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  3. Single Layer Upright Sprinkler
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments3} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist4} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  4. Exit Light
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments4} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist5} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  5. Smoke Detectors
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments5} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist6} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  6. Manual Call Point
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments6} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist7} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  7. Fire Alarm Sounder
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments7} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist8} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  8. FHR Stub-out(Anchor Unit Only)
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments8} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist9} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  9. Smoke Extract and Make-Up Air Duct (Anchor unit)
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments9} multiline rows={1} disabled />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderHandoverChecklist3 = (
    <Paper variant="outlined">
      <Stack spacing={3} sx={{ p: 3 }}>
        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.fireSafetyChecklist10} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  10. Others:
                </Typography>
              }
            />
            <TextField value={formData.fireSafetyComments10} multiline rows={1} disabled />
          </Stack>
        </FormGroup>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Mechanical
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.mechanicalChecklist1} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  1. CHW Stub-out (BTU Meter for Anchor Unit Only)
                </Typography>
              }
            />
            <TextField value={formData.mechanicalComments1} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.mechanicalChecklist2} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  2. Condensate Drain Stubout with isulation
                </Typography>
              }
            />
            <TextField value={formData.mechanicalComments2} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.mechanicalChecklist3} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  3. Fresh Air and General Exhaust Duct with VCD and Fire Damper
                </Typography>
              }
            />
            <TextField value={formData.mechanicalComments3} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.mechanicalChecklist4} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  4. Kitchen Exhaust and Make-Up Air Duct
                </Typography>
              }
            />
            <TextField value={formData.mechanicalComments4} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.mechanicalChecklist5} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  5. LPG Stub-out
                </Typography>
              }
            />
            <TextField value={formData.mechanicalComments5} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.mechanicalChecklist6} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  6. Others:
                </Typography>
              }
            />
            <TextField value={formData.mechanicalComments6} multiline rows={1} disabled />
          </Stack>
        </FormGroup>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Electrical
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.electricalChecklist1} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  1. TP Isolator
                </Typography>
              }
            />
            <TextField value={formData.electricalComments1} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.electricalChecklist2} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  2. ONTC Box & Cabling(Fibre Optic)
                </Typography>
              }
            />
            <TextField value={formData.electricalComments2} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.electricalChecklist3} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  3. Power & Control Cable Containment for ECU & FAHU(F&B Units)
                </Typography>
              }
            />
            <TextField value={formData.electricalComments3} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.electricalChecklist4} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  4. Essential Power(Anchor Unit)
                </Typography>
              }
            />
            <TextField value={formData.electricalComments4} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.electricalChecklist5} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  5. Others:
                </Typography>
              }
            />
            <TextField value={formData.electricalComments5} multiline rows={1} disabled />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderHandoverChecklist4 = (
    <Paper variant="outlined">
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Plumbing
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.plumbingChecklist1} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  1. Water Supply Stub-out/ Grey Water Supple for Anchor
                </Typography>
              }
            />
            <TextField value={formData.plumbingComments1} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.plumbingChecklist2} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  2. Kitchen Waste Pipe Stub-out
                </Typography>
              }
            />
            <TextField value={formData.plumbingComments2} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.plumbingChecklist3} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  3. Water Pipe Stub-out
                </Typography>
              }
            />
            <TextField value={formData.plumbingComments3} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.plumbingChecklist4} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  4. Soil Pipe Stub-out
                </Typography>
              }
            />
            <TextField value={formData.plumbingComments4} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.plumbingChecklist5} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  5. Vent Pipe Stub-out
                </Typography>
              }
            />
            <TextField value={formData.plumbingComments5} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.plumbingChecklist6} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  6. CDP Stub-out
                </Typography>
              }
            />
            <TextField value={formData.plumbingComments6} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.plumbingChecklist7} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  7. Others:
                </Typography>
              }
            />
            <TextField value={formData.plumbingComments7} multiline rows={1} disabled />
          </Stack>
        </FormGroup>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Miscellaneous/ Others
        </Typography>

        <FormGroup>
          <Stack spacing={3} sx={{ p: 3 }}>
            <FormControlLabel
              control={<Checkbox checked={formData.othersChecklist1} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  1. Hoarding in good condition
                </Typography>
              }
            />
            <TextField value={formData.othersComments1} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.othersChecklist2} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  2. Hoarding Unit key handed over
                </Typography>
              }
            />
            <TextField value={formData.othersComments2} multiline rows={1} disabled />
            <FormControlLabel
              control={<Checkbox checked={formData.othersChecklist3} disabled />}
              label={
                <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                  3. Others:
                </Typography>
              }
            />
            <TextField value={formData.othersComments3} multiline rows={1} disabled />
          </Stack>
        </FormGroup>
      </Stack>
    </Paper>
  );

  const renderConfirmation = (
    <Paper variant="outlined">
      <CardHeader title="*Confirmation/ Approval of Unit Handover" subheader="TAR Details" />
      <Divider sx={{ mt: 2 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Tenant Assigned Representative(TAR)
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
            <Typography>{formData.tarConfirmationDate}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          *The confirming parties have inspected the above unit and confirm the unit is
          substantially complete for fit out works to commence in accordance with executed lease.
        </Typography>

        <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
          **The tenant and nominated designer/contractor undertake responsibility to conduct
          thorough site survey and verification of LODs against actual site provistions for
          accuracy.
        </Typography>
      </Stack>
    </Paper>
  );

  return (
    <>
      {[
        {
          id: 'page1',
          content: (
            <>
              <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
              {renderFormTitle}
              {renderLease}
              {renderHandoverChecklist1}
            </>
          ),
        },
        {
          id: 'page2',
          content: (
            <>
              <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
              {renderHandoverChecklist2}
            </>
          ),
        },
        {
          id: 'page3',
          content: (
            <>
              <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
              {renderHandoverChecklist3}
            </>
          ),
        },
        {
          id: 'page4',
          content: (
            <>
              <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
              {renderHandoverChecklist4}
            </>
          ),
        },
        {
          id: 'page5',
          content: (
            <>
              <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />
              {renderConfirmation}
            </>
          ),
        },
      ].map((page) => (
        <Box key={page.id} p={4} id={page.id}>
          <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
            <Stack spacing={{ xs: 3, md: 5 }}>{page.content}</Stack>
          </Paper>
        </Box>
      ))}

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
