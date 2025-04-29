import React from 'react';
import { Box, Card, CardHeader, Typography, Grid, Paper, Divider, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import form01 from 'src/_mock/_units/GF-09/FORM01.json';

export function Form02TemplateView() {
  const formData = {
    development: form01.tenantDetails.shop,
    area: form01.unitDetails.area,
    unitNumber: form01.unitDetails.unitNumber,
    floor: form01.unitDetails.floor,
    zone: form01.unitDetails.zone,
    category: form01.unitDetails.category,
    subCategory: form01.unitDetails.subCategory,
    areaComment: form01.fields.areaComment,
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

  const tar = (
    <Paper variant="outlined">
      <CardHeader title="TAR" subheader="Contact Details" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Name</Typography>
            <Typography></Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography></Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Contact Number</Typography>
            <Typography></Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const designer = (
    <Paper variant="outlined">
      <CardHeader title="DESIGNER" subheader="Contact Details" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Name</Typography>
            <Typography></Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Company</Typography>
            <Typography></Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Contact Number</Typography>
            <Typography></Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Address</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">website</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const contractor = (
    <Paper variant="outlined">
      <CardHeader title="CONTRACTOR" subheader="Contact Details" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Name</Typography>
            <Typography></Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Company</Typography>
            <Typography></Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Contact Number</Typography>
            <Typography></Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Address</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">website</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const tenantResponsibility = (
    <Paper variant="outlined">
      <CardHeader title="TENANT RESPONSIBILITY STATEMENT" subheader="Tenant Responsibility" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography></Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  return (
    <Box p={4}>
      <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
        <Logo sx={{ width: 350, height: 60, mb: 5 }} disableLink />

        <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
          FORM 02 - TAR, DESIGNER & CONTRACTOR APPOINTMENT APPROVAL
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Stack spacing={{ xs: 3, md: 5 }}>
          {renderLease}
          {tar}
          {designer}
          {contractor}
          {tenantResponsibility}
        </Stack>
      </Paper>
    </Box>
  );
}
