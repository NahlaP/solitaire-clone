"use client";

import { Box, Card, CardHeader, Divider, Grid, Input, Link, Stack, Typography } from "@mui/material"
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Scrollbar } from "src/components/scrollbar"

const UNITS = [
  { unit: 'GF#09', shop: 'Tory Burch'},
  { unit: 'GF#23', shop: 'VALENTINO'},
  { unit: 'GF#07', shop: 'NIKE'},
]

export default function UnitList() {

  const router = useRouter();

  const [list, setList] = useState<typeof UNITS>(UNITS);
  const [current, setCurrent] = useState<string>("GF#09");

  const inpuListener = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if(value === ''){
      setList(UNITS);
      return;
    }
    const filtered = UNITS.filter(item => item.unit.toLowerCase().includes(value.toLowerCase()) || item.shop.toLowerCase().includes(value.toLowerCase()));
    setList(filtered);
  }

  return (
    <Card sx={{height: 500}}>
      <Input onChange={inpuListener} placeholder="Search Units" fullWidth sx={{py: 1, px:2}}/>
      <Scrollbar>
        <Stack divider={ <Divider sx={{borderStyle: 'dashed'}} /> }>
          {list.map(
            (item, index) => (
              <Box
                key={item.unit}
                sx={{
                  pl: 2,
                  pr: 1,
                  py: 1.5,
                  display: 'flex',
                  cursor: 'pointer'
                }}
                // bgcolor={item.unit === current ? "rgba(0,0,0,0.05)":undefined}
                onClick={() => router.push("/unit")}
              >
                <Link color='inherit' sx={{ cursor: 'pointer', pr:1, fontSize: "14px"}} > {item.shop} ({item.unit}) </Link>
              </Box>
            ))}
        </Stack>
      </Scrollbar>
    </Card>
  )
}