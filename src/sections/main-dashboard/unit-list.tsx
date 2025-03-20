"use client";

import { Box, Card, Divider, Input, Link, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Scrollbar } from "src/components/scrollbar";

const UNITS = [
  { unit: 'GF#09', shop: 'Tory Burch' },
  { unit: 'GF#23', shop: 'VALENTINO' },
  { unit: 'GF#07', shop: 'NIKE' },
  { unit: 'GF#12', shop: 'Adidas' },
  { unit: 'GF#15', shop: 'Puma' },
  { unit: 'GF#18', shop: 'Reebok' },
  { unit: 'GF#21', shop: 'Under Armour' },
  { unit: 'GF#24', shop: 'New Balance' },
  { unit: 'GF#27', shop: 'Asics' },
  { unit: 'GF#30', shop: 'Converse' },
  { unit: 'GF#33', shop: 'Skechers' },
  { unit: 'GF#36', shop: 'Fila' },
  { unit: 'GF#39', shop: 'Brooks' },
  { unit: 'GF#42', shop: 'Saucony' },
  { unit: 'GF#45', shop: 'Mizuno' }
];

export default function UnitList() {

  const router = useRouter();

  const [list, setList] = useState<typeof UNITS>(UNITS);
  const [current, setCurrent] = useState<string>("GF#09");

  const inpuListener = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '') {
      setList(UNITS);
      return;
    }
    const filtered = UNITS.filter(item => item.unit.toLowerCase().includes(value.toLowerCase()) || item.shop.toLowerCase().includes(value.toLowerCase()));
    setList(filtered);
  }

  return (
    <Card sx={{ height: 500, display: 'flex', flexDirection: 'column' }}>
      <Input onChange={inpuListener} placeholder="Search Units" fullWidth sx={{ py: 1, px: 2 }} />
      <Scrollbar sx={{ flex: 1 }}>
        <Stack divider={<Divider sx={{ borderStyle: 'dashed' }} />} sx={{ overflowY: 'auto', height: '100%' }}>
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
                <Link color='inherit' sx={{ cursor: 'pointer', pr: 1, fontSize: "14px" }}> {item.shop} ({item.unit}) </Link>
              </Box>
            ))}
        </Stack>
      </Scrollbar>
    </Card>
  )
}