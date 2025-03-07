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
  { unit: 'GF#09', shop: 'Tory Burch'},
  { unit: 'GF#23', shop: 'VALENTINO'},
  { unit: 'GF#07', shop: 'NIKE'},
]

export default function UnitListWidget(){
    return (
      <Card sx={{minHeight: 300}}>
        <CardHeader
          title="Units"
          subheader={`You have ${UNITS.length} Units`}
          sx={{ mb: 3 }}
          // action={
          //   <Button endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}>View All</Button>
          // }
        />

        <Scrollbar>
          <Stack divider={ <Divider sx={{borderStyle: 'dashed'}} /> }>

            {UNITS.map(
              (item, index) => (
                <Box
                  key={item.unit}
                  sx={{
                    pl: 2,
                    pr: 1,
                    py: 1.5,
                    display: 'flex',
                  }}
                  bgcolor={index === 0 ? "rgba(0,0,0,0.05)":undefined}
                >
                  <Link color='inherit' sx={{ cursor: 'pointer', pr:1, fontSize: "14px"}} > {item.shop} ({item.unit}) </Link>
                </Box>
              ))}

          </Stack>
        </Scrollbar>
      </Card>
    )
}
