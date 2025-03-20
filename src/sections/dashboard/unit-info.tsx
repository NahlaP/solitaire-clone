import { Box, Card, CardHeader, Grid, Typography } from "@mui/material";


function UnitCard(props: {title: string, description: string}){
  return (
    <Box>
      <Typography variant="caption" color="textSecondary">{props.title}</Typography>
      <Typography sx={{whiteSpace:"nowrap", overflow:"hidden",textOverflow: "ellipsis"}} variant="body2">{props.description}</Typography>
    </Box>
  )

}

export default function UnitInfo() {
  return (
    <Card sx={{minHeight: 300, overflow: "hidden"}}>
      <CardHeader
        title="Unit Info"
        subheader="TORY BURCH #GF09"
        sx={{ pb: 2, mb:1, backgroundColor: "rgba(0,0,0,0.05)" }}
      />
    <Grid sx={{mx:1, mb:3,  overflow: "hidden"}} container spacing={2}>
        <Grid item xs={4}>
          <UnitCard title="Development" description="Tory Burch" />
        </Grid>
        <Grid item xs={4}>
          <UnitCard title="Unit Number" description="GF#09" />
        </Grid>
        <Grid item xs={4}>
          <UnitCard title="Unit Category" description="Line Shop" />
        </Grid>
        <Grid item xs={4}>
          <UnitCard title="Unit Area(sqm)" description="462.5" />
        </Grid>
        <Grid item xs={4}>
          <UnitCard title="Unit Floor" description="Groud Floor" />
        </Grid>
        <Grid item xs={4}>
          <UnitCard title="Unit Zone" description="6,7" />
        </Grid>
        <Grid item xs={12}>
          <UnitCard title="Sub-Category" description="Leather goods, sunglasses, perfumes and accessories" />
        </Grid>
      </Grid>

    </Card>
  )
}