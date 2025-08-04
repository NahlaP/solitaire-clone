import { Box, Card, CardHeader, Grid, Typography } from '@mui/material';

function UnitCard(props: { title: string; description: string }) {
  return (
    <Box>
      <Typography variant="caption" sx={{ color: '#A86E49' }}>
        {props.title}
      </Typography>
      <Typography
        sx={{
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
        variant="body2"
      >
        {props.description}
      </Typography>
    </Box>
  );
}

interface UnitInfoProps {
  unitDetails: {
    development: string;
    unitNumber: string;
    unitCategory: string;
    unitArea: string;
    unitFloor: string;
    unitZone: string;
    parentCompany: string;
    company: string;
    subCategory: string;
    isOffline: boolean;
  };
}

export default function UnitInfo({ unitDetails }: UnitInfoProps) {
  return (
    <Card sx={{ minHeight: 300, overflow: 'hidden' }}>
      <CardHeader title="Unit Info" sx={{ pb: 2, mb: 1 }} />
      <Grid sx={{ mx: 1, mb: 3, overflow: 'hidden' }} container spacing={2}>
        {/*<Grid item xs={4}>
          <UnitCard title="Development" description={unitDetails.development} />
        </Grid> */}
        <Grid item xs={4}>
          <UnitCard title="Unit Number" description={unitDetails.unitNumber} />
        </Grid>
        <Grid item xs={4}>
          <UnitCard title="Unit Area(sqm)" description={unitDetails.unitArea} />
        </Grid>
        <Grid item xs={4}>
          <UnitCard title="Unit Floor" description={unitDetails.unitFloor} />
        </Grid>
        {/*<Grid item xs={4}>
          <UnitCard title="Unit Zone" description={unitDetails.unitZone} />
        </Grid> */}

        <Grid item xs={4}>
          <UnitCard title="Parent Company" description={unitDetails.parentCompany} />
        </Grid>
        <Grid item xs={4}>
          <UnitCard title="Company" description={unitDetails.company} />
        </Grid>
      </Grid>
      <Grid sx={{ mx: 1, mb: 3, overflow: 'hidden' }} container spacing={2}>
        <Grid item xs={4}>
          <UnitCard title="Unit Category" description={unitDetails.unitCategory} />
        </Grid>
        <Grid item xs={7}>
          <UnitCard title="Sub-Category" description={unitDetails.subCategory} />
        </Grid>
      </Grid>
    </Card>
  );
}
