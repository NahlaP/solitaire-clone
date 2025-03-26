import { forwardRef } from 'react';
import SimpleBar from 'simplebar-react';

import Box from '@mui/material/Box';

import { scrollbarClasses } from './classes';

import type { ScrollbarProps } from './types';

// ----------------------------------------------------------------------

export const Scrollbar = forwardRef<HTMLDivElement, ScrollbarProps>(
  ({ slotProps, children, fillContent, naturalScroll, sx, ...other }, ref) => (
    <Box
      // component={SimpleBar}
      scrollableNodeProps={{ ref }}
      clickOnTrack={false}
      className={scrollbarClasses.root}
      sx={{
        minWidth: 0,
        minHeight: 0,
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        '& .simplebar-wrapper': {
          overflow: 'auto', // Ensure the scrollbar is always visible
          ...slotProps?.wrapper,
        } as React.CSSProperties,
        '& .simplebar-content-wrapper': {
          overflow: 'auto !important', // Force the scrollbar to always show
          ...slotProps?.contentWrapper,
        } as React.CSSProperties,
        '& .simplebar-scrollbar': {
          opacity: 1, // Make the scrollbar fully visible
          visibility: 'visible', // Ensure the scrollbar is always visible
        },
        '& .simplebar-content': {
          ...(fillContent && {
            minHeight: 1,
            display: 'flex',
            flex: '1 1 auto',
            flexDirection: 'column',
          }),
          ...slotProps?.content,
        } as React.CSSProperties,
        ...sx,
      }}
      {...other}
    >
      {children}
    </Box>
  )
);
