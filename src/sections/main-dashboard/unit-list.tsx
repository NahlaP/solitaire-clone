'use client';

import {
  Box,
  Button,
  Card,
  Divider,
  Input,
  Popover,
  Stack,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CardHeader,
  Typography,
  Skeleton,
} from '@mui/material';
import { GridFilterAltIcon } from '@mui/x-data-grid';
import { useRouter } from 'src/routes/hooks';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useAuthContext } from 'src/auth/hooks';
import { Scrollbar } from 'src/components/scrollbar';
import { Iconify } from 'src/components/iconify';
import IconButton from '@mui/material/IconButton';
import { IUnitForm } from 'src/types/official/unit';
import awsAxios from 'src/utils/aws-axios';
import { useFloorPlanContext } from './floor-plan-context';

// Floor order for sorting
const FLOOR_ORDER = ['Ground Floor', 'First Floor', 'Second Floor', 'GF', '1F', '2F'];

export interface UnitType {
  id: string;
  unit: string;
  shop: string;
  estimatedTradeDate?: string;
  floor?: string;
  phase?: string;
}

function toPascalCase(str: string) {
  if (!str) return '';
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

// Helper to normalize floor names
function normalizeFloor(floor: string): string {
  if (!floor) return '';
  const lowerFloor = floor.toLowerCase();
  if (lowerFloor.includes('ground') || lowerFloor === 'gf') return 'Ground Floor';
  if (lowerFloor.includes('first') || lowerFloor === '1f') return 'First Floor';
  if (lowerFloor.includes('second') || lowerFloor === '2f') return 'Second Floor';
  return floor;
}

// Helper to get tab value from floor
function getTabFromFloor(floor: string): string {
  const normalizedFloor = normalizeFloor(floor);
  if (normalizedFloor === 'Ground Floor') return 'gf';
  if (normalizedFloor === 'First Floor') return '1f';
  if (normalizedFloor === 'Second Floor') return '2f';
  return 'gf'; // default
}

function customFloorSort(a: UnitType, b: UnitType) {
  const aFloor = normalizeFloor(a.floor || getFloorPrefix(a.unit));
  const bFloor = normalizeFloor(b.floor || getFloorPrefix(b.unit));
  const aIdx = FLOOR_ORDER.indexOf(aFloor);
  const bIdx = FLOOR_ORDER.indexOf(bFloor);

  if (aIdx !== -1 && bIdx !== -1) {
    if (aIdx !== bIdx) return aIdx - bIdx;
    // Same floor, compare unit numbers
    const aNum = getUnitNumber(a.unit);
    const bNum = getUnitNumber(b.unit);
    if (!isNaN(aNum) && !isNaN(bNum)) return aNum - bNum;
    return a.unit.localeCompare(b.unit);
  }
  if (aIdx !== -1) return -1;
  if (bIdx !== -1) return 1;
  return a.unit.localeCompare(b.unit);
}

// Sorting functions for different criteria
function sortByShopName(a: UnitType, b: UnitType) {
  return (a.shop || '').localeCompare(b.shop || '');
}

function sortByUnitNumber(a: UnitType, b: UnitType) {
  return a.unit.localeCompare(b.unit);
}

function sortByEstimatedTradeDate(a: UnitType, b: UnitType) {
  if (!a.estimatedTradeDate && !b.estimatedTradeDate) return 0;
  if (!a.estimatedTradeDate) return 1;
  if (!b.estimatedTradeDate) return -1;
  return new Date(a.estimatedTradeDate).getTime() - new Date(b.estimatedTradeDate).getTime();
}

export default function UnitList() {
  const router = useRouter();
  const [initialList, setInitialList] = useState<UnitType[]>([]);
  const [list, setList] = useState<UnitType[]>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [filter] = useState({ unit: '', shop: '' });
  const [sortOrder, setSortOrder] = useState<
    'floor' | 'shopName' | 'unitNumber' | 'estimatedTradeDate'
  >('floor');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { user } = useAuthContext();
  const { selectedTab, setSelectedTab, setHighlightedUnit, highlightedFromFloorPlan, setUnitData } =
    useFloorPlanContext();

  const fetchUnitList = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await awsAxios.get('/forms/units');
      const response = data as IUnitForm[];

      const mapped = response.map((item) => ({
        id: item.PK,
        unit: item.unitNumber,
        shop: item.shopName,
        estimatedTradeDate: item.estimatedTradeDate,
        floor: item.floor,
        phase: item.phase,
      }));

      // Create a unit data map for context
      const unitDataMap = mapped.reduce(
        (acc, item) => {
          acc[item.unit] = item;
          return acc;
        },
        {} as Record<string, (typeof mapped)[0]>
      );
      setUnitData(unitDataMap);

      // Apply custom floor sort for default
      mapped.sort(customFloorSort);
      setInitialList(mapped);

      // Set initial tab based on available floors (Ground Floor has priority)
      const availableFloors = Array.from(
        new Set(mapped.map((item) => normalizeFloor(item.floor || getFloorPrefix(item.unit))))
      );
      if (availableFloors.includes('Ground Floor')) {
        setSelectedTab('gf');
      } else if (availableFloors.includes('First Floor')) {
        setSelectedTab('1f');
      } else if (availableFloors.includes('Second Floor')) {
        setSelectedTab('2f');
      } else {
        setSelectedTab('gf');
      }

      // Initially filter by the determined floor
      setList(mapped);
    } catch (error) {
      console.error('Error fetching Tenant List:', error);
      toast.error('Error fetching Tenant List');
      setError(error as Error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnitList();
  }, []);

  // Filter list when selectedTab changes
  useEffect(() => {
    if (initialList.length > 0) {
      const targetFloor =
        selectedTab === 'gf'
          ? 'Ground Floor'
          : selectedTab === '1f'
            ? 'First Floor'
            : selectedTab === '2f'
              ? 'Second Floor'
              : 'Ground Floor';

      const filtered = initialList.filter((item) => {
        const itemFloor = normalizeFloor(item.floor || getFloorPrefix(item.unit));
        return itemFloor === targetFloor;
      });

      setList(filtered);
    }
  }, [selectedTab, initialList]);

  const inputListener = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // First filter by selected floor
    const targetFloor =
      selectedTab === 'gf'
        ? 'Ground Floor'
        : selectedTab === '1f'
          ? 'First Floor'
          : selectedTab === '2f'
            ? 'Second Floor'
            : 'Ground Floor';

    const floorFiltered = initialList.filter((item) => {
      const itemFloor = normalizeFloor(item.floor || getFloorPrefix(item.unit));
      return itemFloor === targetFloor;
    });

    // Then filter by search text
    if (value === '') {
      setList(floorFiltered);
      return;
    }

    const searchFiltered = floorFiltered.filter(
      (item) =>
        item.unit.toLowerCase().includes(value.toLowerCase()) ||
        item.shop.toLowerCase().includes(value.toLowerCase())
    );
    setList(searchFiltered);
  };

  const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setAnchorEl(null);
  };

  const applyFilter = () => {
    // First filter by selected floor
    const targetFloor =
      selectedTab === 'gf'
        ? 'Ground Floor'
        : selectedTab === '1f'
          ? 'First Floor'
          : selectedTab === '2f'
            ? 'Second Floor'
            : 'Ground Floor';

    let filtered = initialList.filter((item) => {
      const itemFloor = normalizeFloor(item.floor || getFloorPrefix(item.unit));
      return itemFloor === targetFloor;
    });

    // Then apply additional filters
    filtered = filtered.filter(
      (item) =>
        item.unit.toLowerCase().includes(filter.unit.toLowerCase()) &&
        item.shop.toLowerCase().includes(filter.shop.toLowerCase())
    );

    // Apply sorting based on selected order
    switch (sortOrder) {
      case 'shopName':
        filtered = filtered.sort(sortByShopName);
        break;
      case 'unitNumber':
        filtered = filtered.sort(sortByUnitNumber);
        break;
      case 'estimatedTradeDate':
        filtered = filtered.sort(sortByEstimatedTradeDate);
        break;
      case 'floor':
      default:
        filtered = filtered.sort(customFloorSort);
        break;
    }

    setList(filtered);
    handleFilterClose();
  };

  const open = Boolean(anchorEl);
  const id = open ? 'filter-popover' : undefined;

  // Loading state
  if (loading) {
    return (
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardHeader title="Tenant List" />
        <Box sx={{ flex: 1, p: 3 }}>
          <Skeleton variant="rectangular" height={40} sx={{ mb: 2 }} />
          {[...Array(5)].map((_, index) => (
            <Skeleton key={index} height={60} sx={{ mb: 1 }} />
          ))}
        </Box>
      </Card>
    );
  }

  // Error state
  if (error) {
    return (
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardHeader title="Tenant List" />
        <Box
          sx={{
            flex: 1,
            p: 3,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <Typography color="error" gutterBottom>
            Failed to load units
          </Typography>
          <Button onClick={fetchUnitList} variant="contained">
            Retry
          </Button>
        </Box>
      </Card>
    );
  }

  // Empty state
  if (list.length === 0 && !loading) {
    return (
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardHeader title="Tenant List" />
        <Box position="relative">
          <Input
            onChange={inputListener}
            placeholder="Search Units"
            fullWidth
            sx={{ py: 1, px: 2 }}
          />
        </Box>
        <Box
          sx={{
            flex: 1,
            p: 3,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <Typography color="text.secondary">No units found</Typography>
        </Box>
      </Card>
    );
  }

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <CardHeader
        title="Tenant List"
        action={
          user?.role === 'SMT' && (
            <IconButton onClick={() => router.push('/ptlf')}>
              <Iconify icon={'mingcute:add-line'} />
            </IconButton>
          )
        }
      />
      <Box position="relative">
        <Input
          onChange={inputListener}
          placeholder="Search Units"
          fullWidth
          sx={{ py: 1, px: 2 }}
        />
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
                  onChange={(e) =>
                    setSortOrder(
                      e.target.value as 'floor' | 'shopName' | 'unitNumber' | 'estimatedTradeDate'
                    )
                  }
                >
                  <MenuItem value="floor">By Floor</MenuItem>
                  <MenuItem value="shopName">By Shop Name</MenuItem>
                  <MenuItem value="unitNumber">By Unit Number</MenuItem>
                  <MenuItem value="estimatedTradeDate">By Trade Date</MenuItem>
                </Select>
              </FormControl>
              <Button variant="contained" color="primary" onClick={applyFilter}>
                Apply Filter
              </Button>
            </Stack>
          </Card>
        </Popover>
      </Box>
      <Box sx={{ flex: 1, overflow: 'auto', minHeight: 0 }}>
        <Stack divider={<Divider sx={{ borderStyle: 'dashed' }} />}>
          {list.map((item) => {
            const isHighlightedFromFloorPlan =
              highlightedFromFloorPlan &&
              item.unit.toLowerCase() === highlightedFromFloorPlan.toLowerCase();

            return (
              <Box
                key={item.unit}
                sx={{
                  pl: 2,
                  pr: 1,
                  py: 1.5,
                  display: 'flex',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s, box-shadow 0.2s',
                  backgroundColor: isHighlightedFromFloorPlan ? 'action.hover' : 'transparent',
                  boxShadow: 'none',
                  border: '1px solid transparent',
                  borderColor: 'transparent',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
                onClick={() => router.push(`/unit/${encodeURIComponent(item.id)}`)}
                onMouseEnter={() => {
                  const floor = item.floor || getFloorPrefix(item.unit);
                  setSelectedTab(getTabFromFloor(floor));
                  setHighlightedUnit(item.unit);
                }}
                onMouseLeave={() => {
                  setHighlightedUnit(null);
                }}
              >
                <Typography variant="body2" sx={{ fontSize: '14px' }}>
                  {item.unit} {toPascalCase(item.shop)}
                </Typography>
              </Box>
            );
          })}
        </Stack>
      </Box>
    </Card>
  );
}
