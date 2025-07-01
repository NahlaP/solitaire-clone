'use client';

import {
  Box,
  Button,
  Card,
  Divider,
  Input,
  Link,
  Popover,
  Stack,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CardHeader,
} from '@mui/material';
import { GridFilterAltIcon } from '@mui/x-data-grid';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useAuthContext } from 'src/auth/hooks';
import { Scrollbar } from 'src/components/scrollbar';
import { IUnitForm } from 'src/types/official/unit';
import awsAxios from 'src/utils/aws-axios';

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
  { unit: 'GF#45', shop: 'Mizuno' },
];

export interface UnitType {
  id: string;
  unit: string;
  shop: string;
}

function toPascalCase(str: string) {
  return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase());
}

function getFloorPrefix(unit: string) {
  const match = unit.match(/^(GF|\dF)/i);
  return match ? match[0].toUpperCase() : unit;
}

function getUnitNumber(unit: string) {
  // Extracts the number after the #, e.g., 'GF#09' => 9
  const match = unit.match(/#(\d+)/);
  return match ? parseInt(match[1], 10) : NaN;
}

const FLOOR_ORDER = ['GF', '1F', '2F'];

function customFloorSort(a: UnitType, b: UnitType) {
  const aPrefix = getFloorPrefix(a.unit);
  const bPrefix = getFloorPrefix(b.unit);
  const aIdx = FLOOR_ORDER.indexOf(aPrefix);
  const bIdx = FLOOR_ORDER.indexOf(bPrefix);
  if (aIdx !== -1 && bIdx !== -1) {
    if (aIdx !== bIdx) return aIdx - bIdx;
    // Same floor, compare unit numbers numerically
    const aNum = getUnitNumber(a.unit);
    const bNum = getUnitNumber(b.unit);
    if (!isNaN(aNum) && !isNaN(bNum)) return aNum - bNum;
    // Fallback to string comparison if numbers are not found
    return a.unit.localeCompare(b.unit);
  }
  if (aIdx !== -1) return -1;
  if (bIdx !== -1) return 1;
  return a.unit.localeCompare(b.unit);
}

export default function UnitList() {
  const router = useRouter();
  const [initialList, setInitialList] = useState<UnitType[]>([]);
  const [list, setList] = useState<UnitType[]>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [filter, setFilter] = useState({ unit: '', shop: '' });
  const [sortOrder, setSortOrder] = useState<'alphabetical' | 'reverse'>('alphabetical');
  const { user } = useAuthContext();

  // on mounth fetch unit list depending on user role
  const fetchUnitList = async () => {
    try {
      // TODO - test rest of the roles (DESIGNER, TAR, DELIVERY)
      // if (user?.role === "SMT" || user?.role === "CAR") {
      const { data } = await awsAxios.get('/forms/units');

      const response = data as IUnitForm[];

      {
        /* setList(
        response.map((item) => ({
          id: item.PK,
          unit: item.unitNumber,
          shop: item.shopName,
        }))
      );
      setInitialList(
        response.map((item) => ({
          id: item.PK,
          unit: item.unitNumber,
          shop: item.shopName,
        }))
      );
      // }
    } catch (error) {
      toast.error('Error fetching unit list');
    }
  };*/
      }

      const mapped = response.map((item) => ({
        id: item.PK,
        unit: item.unitNumber,
        shop: item.shopName,
      }));
      // Apply custom floor sort for default
      mapped.sort(customFloorSort);
      setList(mapped);
      setInitialList(mapped);
      // }
    } catch (error) {
      toast.error('Error fetching unit list');
    }
  };

  useEffect(() => {
    fetchUnitList();
  }, []);

  const inpuListener = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '') {
      setList(initialList);
      return;
    }
    const filtered = initialList.filter(
      (item) =>
        item.unit.toLowerCase().includes(value.toLowerCase()) ||
        item.shop.toLowerCase().includes(value.toLowerCase())
    );
    setList(filtered);
  };

  const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setAnchorEl(null);
  };

  const applyFilter = () => {
    let filtered = initialList.filter(
      (item) =>
        item.unit.toLowerCase().includes(filter.unit.toLowerCase()) &&
        item.shop.toLowerCase().includes(filter.shop.toLowerCase())
    );

    if (sortOrder === 'alphabetical') {
      filtered = filtered.sort((a, b) => a.shop.localeCompare(b.shop));
    } else if (sortOrder === 'reverse') {
      filtered = filtered.sort((a, b) => b.shop.localeCompare(a.shop));
    }

    setList(filtered);
    handleFilterClose();
  };

  const open = Boolean(anchorEl);
  const id = open ? 'filter-popover' : undefined;

  return (
    <Card sx={{ height: '100%', minHeight: 500, display: 'flex', flexDirection: 'column' }}>
      <CardHeader title="Unit List" />
      <Box position="relative">
        <Input onChange={inpuListener} placeholder="Search Units" fullWidth sx={{ py: 1, px: 2 }} />
        <Box
          component="button"
          type="button"
          onClick={handleFilterClick}
          sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            color: 'text.secondary',
            padding: '0px 8px',
            cursor: 'pointer',
            bgcolor: 'transparent',
            border: 'none',
            zIndex: 2,
          }}
        >
          <GridFilterAltIcon color="action" />
        </Box>
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleFilterClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          <Card sx={{ p: 2, width: 300 }}>
            <Stack spacing={2}>
              <FormControl fullWidth>
                <InputLabel sx={{ bgcolor: 'white' }}>Sort Order</InputLabel>
                <Select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as 'alphabetical' | 'reverse')}
                >
                  <MenuItem value="alphabetical">Ascending</MenuItem>
                  <MenuItem value="reverse">Descending</MenuItem>
                </Select>
              </FormControl>
              <Button variant="contained" color="primary" onClick={applyFilter}>
                Apply Filter
              </Button>
            </Stack>
          </Card>
        </Popover>
      </Box>
      <Scrollbar sx={{ flex: 1 }}>
        <Stack
          divider={<Divider sx={{ borderStyle: 'dashed' }} />}
          sx={{ overflowY: 'auto', height: '100%' }}
        >
          {list.map((item, index) => (
            <Box
              key={item.unit}
              sx={{
                pl: 2,
                pr: 1,
                py: 1.5,
                display: 'flex',
                cursor: 'pointer',
              }}
              onClick={() => router.push(`/unit/${encodeURIComponent(item.id)}`)}
            >
              <Link color="inherit" sx={{ cursor: 'pointer', pr: 1, fontSize: '14px' }}>
                {item.unit} {toPascalCase(item.shop)}
              </Link>
            </Box>
          ))}
        </Stack>
      </Scrollbar>
    </Card>
  );
}
