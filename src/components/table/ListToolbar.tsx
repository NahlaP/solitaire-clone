



'use client';

import * as React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import {
  GridToolbarContainer,
  GridToolbarColumnsButton,
  GridToolbarFilterButton,
  GridToolbarQuickFilter,
} from '@mui/x-data-grid';
import { Iconify } from 'src/components/iconify';

export type ListToolbarProps = {
  title?: string;
  onAdd?: () => void;
  addLabel?: string;
  showColumnsButton?: boolean;
  showFilterButton?: boolean;
  quickFilterPlaceholder?: string;
  rightExtra?: React.ReactNode;
};

export default function ListToolbar({
  title = 'List',
  onAdd,
  addLabel = 'Add',
  showColumnsButton = true,
  showFilterButton = true,
  quickFilterPlaceholder = 'Search…',
  rightExtra,
}: ListToolbarProps) {
  return (
    <GridToolbarContainer
      sx={{
        px: 1,
        py: 0.5,
        minHeight: 56, 
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%' }}>
        <Typography variant="h6">{title}</Typography>

        <Stack direction="row" alignItems="center" spacing={1} sx={{ flexShrink: 0 }}>

          <Box
            sx={{
              width: 220,
              mr: 1,
              display: 'flex',
              alignItems: 'center',
              
              '& .MuiInputBase-root': {
                height: 38,             
                minHeight: 28,
                fontSize: 12,
              },
              '& .MuiOutlinedInput-input': {
                padding: '0 8px',
                lineHeight: '28px',
              },
           
              '& .MuiOutlinedInput-notchedOutline': { top: 0 },
            }}
          >
            <GridToolbarQuickFilter debounceMs={400} placeholder={quickFilterPlaceholder} />
          </Box>

          {onAdd && (
            <Button size="small" startIcon={<Iconify icon="mingcute:add-line" />} onClick={onAdd}>
              {addLabel}
            </Button>
          )}

          {rightExtra}
          {showColumnsButton && <GridToolbarColumnsButton />}
          {showFilterButton && <GridToolbarFilterButton />}
        </Stack>
      </Stack>
    </GridToolbarContainer>
  );
}
