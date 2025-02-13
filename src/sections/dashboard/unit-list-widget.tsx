import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import CardHeader from "@mui/material/CardHeader";

import {Iconify} from "src/components/iconify";
import {Scrollbar} from "src/components/scrollbar";

const UNITS = [
  { unit: 'GF#01', shop: 'Drop Kick'},
  { unit: 'GF#02', shop: 'Adidas'},
  { unit: 'GF#03', shop: 'Nike'},
]

export default function UnitListWidget(){
    return (
      <Card sx={{minHeight: 300}}>
        <CardHeader
          title="Units"
          subheader="You have 3 Units"
          sx={{ mb: 3 }}
          action={
            <Button endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}>View All</Button>
          }
        />

        <Scrollbar>
          <Stack divider={ <Divider sx={{borderStyle: 'dashed'}} /> }>

            {UNITS.map(
              (item) => (
                <Box
                  sx={{
                    pl: 2,
                    pr: 1,
                    py: 1.5,
                    display: 'flex',
                  }}
                >
                  <Link color='inherit' sx={{ cursor: 'pointer', pr:1}} > {item.shop} ({item.unit}) </Link>
                </Box>
              ))}

          </Stack>
        </Scrollbar>
      </Card>
    )
}
