import React from 'react';
import { Box, Card, CardHeader, Typography, Grid, Paper, Divider, Stack } from '@mui/material';

import { Logo } from 'src/components/logo';

import form01 from 'src/_mock/_units/GF-09/FORM01.json';

export function Form03TemplateView() {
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

  const renderMilestone = (
    <Paper variant="outlined">
      <CardHeader title="MILESTONE DATES as per the LEASE" subheader="Milestone Details" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Design
        </Typography>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          1. Kick-off Meeting
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          2. Tenant Authorized Rep(TAR) Appointment (Form 2)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          3. Designer Appointment (Form 2)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          4. *Concept Design Submission (Form 4)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          5. *ARCH Detail Design Compliant submission date 5/5a
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          6. *MEP Detail Design Compliant submission date (Form 6)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          7. Contractor Appointment (Form 2)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          8. *Fit-out period as per the lease (no. of)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Authority
        </Typography>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          9. Municipality building permit
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          10. Civil Defense Fire Life Safety drawing approval
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          11. Civil Defense LPG drawing approval (if applicable)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          12. SEC/W&E drawing approval
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          13. OTHERS: CID/HA/CB/Food Authority (if applicable)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="h6" sx={{ mb: 0.5 }}>
          Execution
        </Typography>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          14. *Estimated Unit Handover/ Fit-out Commencement Date (Form 8)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          15. Site Mobilization NOC can proceed upon compliance (Form 9)
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          16. Ceiling Closure
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          17. Shop Front Start
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          18. Second Fix Start
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          19. Shop front Completion and Signage
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          20. MEP Services Energization Start
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          21. Merchandise/ Stocking Start
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          22. *Estimated Opening Date
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Days</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderPenalty = (
    <Paper variant="outlined">
      <CardHeader title="PENALTY STRUCTURE" subheader="(applicable as per Lease)" />
      <Divider sx={{ mt: 2 }} />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography fontWeight="bold" sx={{ mb: 0.5 }}>
          Penalty
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Amount</Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Time</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );

  const renderConfirmation = (
    <Paper variant="outlined">
      <CardHeader title="MILESTONE PROGRAM CONFIRMATION" subheader="Signatories" />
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
            <Typography fontWeight="bold">Confirmation Date</Typography>
            <Typography></Typography>
          </Grid>
        </Grid>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Landlord Representative (RDD)
            </Typography>
            <Typography></Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Confirmation Date</Typography>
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
          FORM 03 - TENANT'S FIT-OUT PROGRAMME MILESTONE
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Stack spacing={{ xs: 3, md: 5 }}>
          {renderLease}
          {renderMilestone}
          {renderPenalty}
          {renderConfirmation}
        </Stack>
      </Paper>
    </Box>
  );
}
