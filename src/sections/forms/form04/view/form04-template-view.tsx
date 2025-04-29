'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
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

import form01 from 'src/_mock/_units/GF-09/FORM01.json';
import form04 from 'src/_mock/_units/GF-09/FORM04.json';

export function Form04TemplateView() {
  const formData = {
    development: form01.tenantDetails.shop,
    area: form01.unitDetails.area,
    unitNumber: form01.unitDetails.unitNumber,
    floor: form01.unitDetails.floor,
    zone: form01.unitDetails.zone,
    category: form01.unitDetails.category,
    subCategory: form01.unitDetails.subCategory,
    areaComment: form01.fields.areaComment,
    checklist1: form04.fields.checklist1,
    checklist2: form04.fields.checklist2,
    checklist3: form04.fields.checklist3,
    checklist4: form04.fields.checklist4,
    checklist5: form04.fields.checklist5,
    checklist6: form04.fields.checklist6,
    checklist7: form04.fields.checklist7,
    checklist8: form04.fields.checklist8,
    checklist9: form04.fields.checklist9,
    others: form04.fields.others,
    checklist10: form04.fields.checklist10,
    checklist11: form04.fields.checklist11,
    checklist12: form04.fields.checklist12,
    checklist13: form04.fields.checklist13,
    checklist14: form04.fields.checklist14,
    checklist15: form04.fields.checklist15,
  };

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

        <Grid item xs={12}>
          <Typography fontWeight="bold">Area / Comment</Typography>
          <Typography>{formData.areaComment}</Typography>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderSubmittalChecklist = (
    <Paper variant="outlined">
      <CardHeader title="SUBMITTAL CHECKLIST" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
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

        <FormGroup>
          <FormControlLabel
            control={<Checkbox name="formData.checklist1" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist2" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "All Drawings are fully dimensioned (metric)"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist3" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "All Drawings are fully referenced in English"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist4" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Line shops and restaurants use: 1/50 scale"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist5" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Anchors and mini-majors : 1/100 scale"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist6" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Materials are clearly referenced on drawings"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist7" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Names of materials manufactures to be included"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist8" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Photos of actual materials sample to be included"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist9" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Others - please indicate here:"
              </Typography>
            }
            disabled
          />
          <TextField value={formData.others} multiline rows={4} disabled />

          <Divider sx={{ borderStyle: 'dashed' }} />

          <FormControlLabel
            control={<Checkbox name="formData.checklist10" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Furniture layout plan with merchandising & services*"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist11" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Flooring Plan*"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist12" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Reflected Ceiling Plan with lighting and AC Diffuser layout*"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist13" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Interior section elevation (at least 2)*"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist14" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Shopfront elevation with SIGNAGE*"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist15" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Shopfront section (at least 1 through entrance and 1 through window display)*"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist16" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "Photos of previous shops or anything that helps explain the concept*"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist17" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "3D rendered perspective of Shopfront with Signage minimum 3 views*"
              </Typography>
            }
            disabled
          />
          <FormControlLabel
            control={<Checkbox name="formData.checklist18" />}
            label={
              <Typography fontWeight="bold" sx={{ color: 'text.primary' }}>
                "3D Interior rendered perspectives with minimum 3 views*"
              </Typography>
            }
            disabled
          />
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
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Designation
            </Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderRDDComments = (
    <Paper variant="outlined">
      <CardHeader
        title="RDD COMMENTS/ REVIEW STATUS
"
      />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <TextField value={formData.others} multiline rows={4} disabled />
      </Stack>
    </Paper>
  );

  return (
    <Box p={4}>
      <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
        <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />

        <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
          FORM 04 - CONCEPT DESIGN SUBMISSION LIST
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Stack spacing={{ xs: 3, md: 5 }}>
          {renderLease}
          {renderSubmittalChecklist}
          {renderConfirmation}
          {renderRDDComments}
        </Stack>
      </Paper>
    </Box>
  );
}
