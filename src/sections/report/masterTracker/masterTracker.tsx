'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useState, type ReactElement, useMemo } from 'react';
import React from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import type { ColumnDef } from '@tanstack/react-table';
import { DashboardContent } from 'src/layouts/dashboard';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { Iconify } from 'src/components/iconify';
import { FlatTrackerData, TrackerData } from 'src/types/tracker';
import ExcelJS from 'exceljs';

// Add helper function to determine text color based on background
const getContrastText = (bgColor: string): string => {
  // Convert hex to RGB
  const hex = bgColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  // Return white for dark backgrounds, black for light
  return luminance > 0.5 ? '#000000' : '#ffffff';
};

// Remove unused header styles and keep only what we need
const StyledTableCell = styled(TableCell)({
  paddingTop: '8px',
  paddingBottom: '8px',
  paddingLeft: '12px',
  paddingRight: '12px',
  border: '1px solid #bdbdbd !important', // Force border with !important
  whiteSpace: 'nowrap',
  textAlign: 'center',
  '&[data-has-value="true"]': {
    backgroundColor: '#FFFDE7',
  },
});


// Legacy column structure (kept for reference, now using TanStack Table columns)
interface Column {
  id: string;
  label: string;
  backgroundColor?: string;
  minWidth?: number;
}

interface ColumnGroup {
  id: string;
  label: string;
  backgroundColor: string;
  columns: (ColumnGroup | Column)[];
}

// Legacy column groups - replaced by tanStackColumns
const legacyColumnGroups: ColumnGroup[] = [
  {
    id: 'leasing',
    label: 'LEASING INFORMATION',
    backgroundColor: '#1976d2', // Primary blue
    columns: [
      {
        id: 'sn',
        label: 'SN.',
        backgroundColor: '#64b5f6', // Light blue
        minWidth: 50,
      },
      {
        id: 'tcCode',
        label: 'TC/DM/MEP',
        backgroundColor: '#64b5f6',
        minWidth: 100,
      },
      {
        id: 'unitType',
        label: 'Unit Type',
        backgroundColor: '#64b5f6',
        minWidth: 100,
      },
      {
        id: 'unitNo',
        label: 'Unit No.',
        backgroundColor: '#64b5f6',
        minWidth: 100,
      },
      {
        id: 'shopName',
        label: 'Shop/Trade Name',
        backgroundColor: '#64b5f6',
        minWidth: 150,
      },
      {
        id: 'zone',
        label: 'Zone',
        backgroundColor: '#64b5f6',
        minWidth: 100,
      },
      {
        id: 'ptlfReceived',
        label: 'PTLF Received',
        backgroundColor: '#64b5f6',
        minWidth: 120,
      },
      {
        id: 'fitOutDays',
        label: 'Fit-Out Days',
        backgroundColor: '#64b5f6',
        minWidth: 100,
      },
      {
        id: 'nlaLod',
        label: 'NLA LOD (SQM)',
        backgroundColor: '#64b5f6',
        minWidth: 100,
      },
    ],
  },
  {
    id: 'kickoff',
    label: 'KICK-OFF',
    backgroundColor: '#00897b', // Teal
    columns: [
      {
        id: 'contactTar',
        label: 'Contact TAR',
        backgroundColor: '#4db6ac', // Light teal
        minWidth: 100,
      },
      {
        id: 'archKom',
        label: 'ARCH KOM',
        backgroundColor: '#4db6ac',
        minWidth: 100,
      },
      {
        id: 'mepKom',
        label: 'MEP KOM',
        backgroundColor: '#4db6ac',
        minWidth: 100,
      },
    ],
  },
  {
    id: 'design',
    label: 'DESIGN APPROVAL STATUS',
    backgroundColor: '#7b1fa2', // Purple
    columns: [
      {
        id: 'conceptDesign',
        label: 'Concept Design',
        backgroundColor: '#ba68c8', // Light purple
        columns: [
          {
            id: 'designerAppointed',
            label: 'Designer Appointed',
            backgroundColor: '#e1bee7', // Lighter purple
            minWidth: 150,
          },
          {
            id: 'blank',
            label: 'Blank',
            backgroundColor: '#e1bee7',
            minWidth: 100,
          },
          {
            id: 'pcd',
            label: 'PCD',
            backgroundColor: '#e1bee7',
            minWidth: 100,
          },
          {
            id: 'submitDate1',
            label: 'SUBMN Date',
            backgroundColor: '#e1bee7',
            minWidth: 120,
          },
          {
            id: 'rev1',
            label: 'Rev',
            backgroundColor: '#e1bee7',
            minWidth: 70,
          },
          {
            id: 'reviewed1',
            label: 'Reviewed/Approved',
            backgroundColor: '#e1bee7',
            minWidth: 120,
          },
        ],
      },
      {
        id: 'detailDesignMep',
        label: 'Detail Design - MEP',
        backgroundColor: '#ba68c8',
        columns: [
          {
            id: 'milestone2',
            label: 'Milestone (MS2) DD Lease Date',
            backgroundColor: '#e1bee7',
            minWidth: 150,
          },
          {
            id: 'submitDate2',
            label: 'SUBMN Date',
            backgroundColor: '#e1bee7',
            minWidth: 120,
          },
          {
            id: 'rev2',
            label: 'Rev',
            backgroundColor: '#e1bee7',
            minWidth: 70,
          },
          {
            id: 'approved2',
            label: 'Approved',
            backgroundColor: '#e1bee7',
            minWidth: 120,
          },
        ],
      },
      {
        id: 'detailDesignArch',
        label: 'Detail Design - ARCH',
        backgroundColor: '#ba68c8',
        columns: [
          {
            id: 'submitDate3',
            label: 'SUBMN Date',
            backgroundColor: '#e1bee7',
            minWidth: 120,
          },
          {
            id: 'rev3',
            label: 'Rev',
            backgroundColor: '#e1bee7',
            minWidth: 70,
          },
          {
            id: 'reviewed2',
            label: 'Reviewed/Approved2',
            backgroundColor: '#e1bee7',
            minWidth: 120,
          },
          {
            id: 'signageApproved',
            label: 'Signage Design & Sample Approved',
            backgroundColor: '#e1bee7',
            minWidth: 150,
          },
          {
            id: 'installed',
            label: 'Installed',
            backgroundColor: '#e1bee7',
            minWidth: 100,
          },
        ],
      },
    ],
  },
  {
    id: 'tvr',
    label: 'TVR',
    backgroundColor: '#d32f2f', // Red
    columns: [
      {
        id: 'ntpPiIssued',
        label: 'NTP/PI Issued',
        backgroundColor: '#ef5350', // Light red
        minWidth: 120,
      },
      {
        id: 'datePaid',
        label: 'Date Paid',
        backgroundColor: '#ef5350',
        minWidth: 100,
      },
      {
        id: 'completed',
        label: 'Completed',
        backgroundColor: '#ef5350',
        minWidth: 100,
      },
    ],
  },
  {
    id: 'fitout',
    label: 'FIT-OUT STATUS',
    backgroundColor: '#f57c00', // Orange
    columns: [
      {
        id: 'contractorAppointed',
        label: 'Contractor Appointed',
        backgroundColor: '#ffb74d', // Light orange
        minWidth: 120,
      },
      {
        id: 'siteMobilization',
        label: 'Site Mobilization NOC Issued',
        backgroundColor: '#ffb74d',
        minWidth: 150,
      },
      {
        id: 'milestone3',
        label: 'Milestone (MS3) Lease Est. FO/HO Date',
        backgroundColor: '#ffb74d',
        minWidth: 150,
      },
      {
        id: 'actualHandover',
        label: 'Actual Handover Date',
        backgroundColor: '#ffb74d',
        minWidth: 120,
      },
      {
        id: 'actualStart',
        label: 'Actual Start On Site',
        backgroundColor: '#ffb74d',
        minWidth: 120,
      },
      {
        id: 'ceilingClosure',
        label: 'Ceiling Closure Approval',
        backgroundColor: '#ffb74d',
        minWidth: 120,
      },
      {
        id: 'finalCeiling',
        label: 'Final Ceiling & Lighting',
        backgroundColor: '#ffb74d',
        minWidth: 120,
      },
      {
        id: 'facadeSignage',
        label: 'Facade + Signage Completion Date',
        backgroundColor: '#ffb74d',
        minWidth: 120,
      },
      {
        id: 'millworks',
        label: 'Millworks Completion',
        backgroundColor: '#ffb74d',
        minWidth: 120,
      },
      {
        id: 'roofEquipment',
        label: 'Roof Equipment Heavy Lifting',
        backgroundColor: '#ffb74d',
        minWidth: 120,
      },
    ],
  },
  {
    id: 'authority',
    label: 'AUTHORITY APPROVAL STATUS',
    backgroundColor: '#388e3c', // Green
    columns: [
      {
        id: 'civilDefense',
        label: 'CIVIL DEFENSE',
        backgroundColor: '#66bb6a', // Light green
        columns: [
          {
            id: 'flsApproved',
            label: 'FLS Approved / Comp Cert',
            backgroundColor: '#a5d6a7', // Lighter green
            minWidth: 120,
          },
          {
            id: 'lpgApproved',
            label: 'LPG Approved / Comp Cert',
            backgroundColor: '#a5d6a7',
            minWidth: 120,
          },
          {
            id: 'lpgSupply',
            label: 'LPG Supply Energized',
            backgroundColor: '#a5d6a7',
            minWidth: 120,
          },
          {
            id: 'elecMegger',
            label: 'Elec MEGGER Insp Approved',
            backgroundColor: '#a5d6a7',
            minWidth: 120,
          },
          {
            id: 'electricityEnergized',
            label: 'Electricity Energized',
            backgroundColor: '#a5d6a7',
            minWidth: 120,
          },
        ],
      },
      {
        id: 'municipality',
        label: 'MUNICIPALITY',
        backgroundColor: '#66bb6a',
        columns: [
          {
            id: 'llNocIssued',
            label: 'LL NOC Issued',
            backgroundColor: '#a5d6a7',
            minWidth: 120,
          },
          {
            id: 'decorPermit',
            label: 'Decor Permit Dwg Approved',
            backgroundColor: '#a5d6a7',
            minWidth: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'blank',
    label: 'MISCELLANEOUS',
    backgroundColor: '#5d4037', // Brown
    columns: [
      {
        id: 'siteProgress',
        label: '% Site Progress',
        backgroundColor: '#8d6e63', // Light brown
        minWidth: 100,
      },
      {
        id: 'buildingOpening',
        label: 'Building Opening Date',
        backgroundColor: '#8d6e63',
        minWidth: 120,
      },
      {
        id: 'fitoutCompletion',
        label: 'Fit-out Completion Date',
        backgroundColor: '#8d6e63',
        minWidth: 120,
      },
      {
        id: 'commentsDelivery',
        label: 'Comments (Delivery)',
        backgroundColor: '#8d6e63',
        minWidth: 150,
      },
      {
        id: 'commentsDesign',
        label: 'Comments (Design Summary)',
        backgroundColor: '#8d6e63',
        minWidth: 150,
      },
      {
        id: 'hoardingStatus',
        label: 'Hoarding Status',
        backgroundColor: '#8d6e63',
        minWidth: 120,
      },
    ],
  },
];



// TanStack Table header rendering function with rowSpan support
const renderTanStackHeaders = (headerGroups: any[]): ReactElement[] => {
  // We need to manually control which headers to render based on their depth and position
  const maxDepth = Math.max(...headerGroups.flatMap(hg => hg.headers.map((h: any) => h.depth)));
  const targetDepth = maxDepth; // Only render the deepest level rows (3 rows total: depths 1, 2, 3)
  
  return headerGroups.slice(0, targetDepth).map((headerGroup, groupIndex) => (
    <TableRow key={headerGroup.id}>
      {headerGroup.headers.map((header: any) => {
        const meta = header.column.columnDef.meta || {};
        const backgroundColor = meta.backgroundColor || '#ffffff';
        
        // For Row 0 (depth 1): Only render group headers that have rowSpan or main group headers
        if (groupIndex === 0) {
          // Only render if this is a depth 1 (main group) header
          if (header.depth !== 1) return null;
          
          const shouldSpanRows = meta.rowSpan === 2;
          
          return (
            <TableCell
              key={header.id}
              colSpan={header.colSpan}
              rowSpan={shouldSpanRows ? 2 : 1}
              component="th"
              style={{
                backgroundColor,
                color: getContrastText(backgroundColor),
              }}
              sx={{
                padding: '16px 8px',
                border: '1px solid #bdbdbd',
                textAlign: 'center',
                whiteSpace: 'pre-line',
                fontSize: '1.1rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                minWidth: meta.minWidth,
              }}
            >
              {flexRender(header.column.columnDef.header, header.getContext())}
            </TableCell>
          );
        }
        
        // For Row 1 (depth 2): Only render sub-group headers that have children (not direct leaf columns)
        if (groupIndex === 1) {
          // Skip if this header's parent has rowSpan (already rendered in row 0)
          const parentHasRowSpan = headerGroups[0].headers.some((h: any) => 
            h.column.columnDef.meta?.rowSpan && 
            h.column.id === header.column.id
          );
          if (parentHasRowSpan) return null;
          
          // Only render depth 2 headers that have a colSpan > 1 (meaning they are group headers with children)
          // This filters out individual leaf columns that appear at depth 2
          if (header.depth !== 2 || header.colSpan === 1) return null;
          
          return (
            <TableCell
              key={header.id}
              colSpan={header.colSpan}
              component="th"
              style={{
                backgroundColor,
                color: getContrastText(backgroundColor),
              }}
              sx={{
                padding: '12px 8px',
                border: '2px solid #bdbdbd',
                textAlign: 'center',
                whiteSpace: 'pre-line',
                fontSize: '1rem',
                fontWeight: 600,
                minWidth: meta.minWidth,
              }}
            >
              {flexRender(header.column.columnDef.header, header.getContext())}
            </TableCell>
          );
        }
        
        // For Row 2 (depth 3): Render all leaf columns
        if (groupIndex === 2) {
          // Only render depth 3 headers (leaf columns)
          if (header.depth !== 3) return null;
          
          return (
            <TableCell
              key={header.id}
              component="th"
              style={{
                backgroundColor,
                color: getContrastText(backgroundColor),
              }}
              sx={{
                padding: '8px',
                border: '1px solid #bdbdbd',
                textAlign: 'center',
                whiteSpace: 'nowrap',
                fontSize: '0.9rem',
                fontWeight: 500,
                minWidth: meta.minWidth,
              }}
            >
              {flexRender(header.column.columnDef.header, header.getContext())}
            </TableCell>
          );
        }
        
        return null;
      })}
    </TableRow>
  ));
};


// Initialize TanStack Table column helper
const columnHelper = createColumnHelper<FlatTrackerData[0]>();

// Define TanStack Table columns with the same structure as the original
const tanStackColumns = [
  // LEASING INFORMATION - spans 2 rows (no sub-headers)
  columnHelper.group({
    id: 'leasingGroup',
    header: 'LEASING INFORMATION',
    meta: {
      backgroundColor: '#1976d2',
      rowSpan: 2,
    },
    columns: [
      columnHelper.accessor('sn', {
        header: 'SN.',
        meta: { backgroundColor: '#64b5f6', minWidth: 50 },
      }),
      columnHelper.accessor('tcCode', {
        header: 'TC/DM/MEP',
        meta: { backgroundColor: '#64b5f6', minWidth: 100 },
      }),
      columnHelper.accessor('unitType', {
        header: 'Unit Type',
        meta: { backgroundColor: '#64b5f6', minWidth: 100 },
      }),
      columnHelper.accessor('unitNo', {
        header: 'Unit No.',
        meta: { backgroundColor: '#64b5f6', minWidth: 100 },
      }),
      columnHelper.accessor('shopName', {
        header: 'Shop/Trade Name',
        meta: { backgroundColor: '#64b5f6', minWidth: 150 },
      }),
      columnHelper.accessor('zone', {
        header: 'Zone',
        meta: { backgroundColor: '#64b5f6', minWidth: 100 },
      }),
      columnHelper.accessor('ptlfReceived', {
        header: 'PTLF Received',
        meta: { backgroundColor: '#64b5f6', minWidth: 120 },
      }),
      columnHelper.accessor('fitOutDays', {
        header: 'Fit-Out Days',
        meta: { backgroundColor: '#64b5f6', minWidth: 100 },
      }),
      columnHelper.accessor('nlaLod', {
        header: 'NLA LOD (SQM)',
        meta: { backgroundColor: '#64b5f6', minWidth: 100 },
      }),
    ],
  }),

  // KICK-OFF - spans 2 rows (no sub-headers)
  columnHelper.group({
    id: 'kickoffGroup',
    header: 'KICK-OFF',
    meta: {
      backgroundColor: '#00897b',
      rowSpan: 2,
    },
    columns: [
      columnHelper.accessor('contactTar', {
        header: 'Contact TAR',
        meta: { backgroundColor: '#4db6ac', minWidth: 100 },
      }),
      columnHelper.accessor('archKom', {
        header: 'ARCH KOM',
        meta: { backgroundColor: '#4db6ac', minWidth: 100 },
      }),
      columnHelper.accessor('mepKom', {
        header: 'MEP KOM',
        meta: { backgroundColor: '#4db6ac', minWidth: 100 },
      }),
    ],
  }),

  // DESIGN APPROVAL STATUS - has sub-headers (no rowSpan)
  columnHelper.group({
    id: 'designGroup',
    header: 'DESIGN APPROVAL STATUS',
    meta: {
      backgroundColor: '#7b1fa2',
    },
    columns: [
      // Concept Design sub-group
      columnHelper.group({
        id: 'conceptDesignGroup',
        header: 'Concept Design',
        meta: { backgroundColor: '#ba68c8' },
        columns: [
          columnHelper.accessor('designerAppointed', {
            header: 'Designer Appointed',
            meta: { backgroundColor: '#e1bee7', minWidth: 150 },
          }),
          columnHelper.accessor('blank', {
            header: 'Blank',
            meta: { backgroundColor: '#e1bee7', minWidth: 100 },
          }),
          columnHelper.accessor('pcd', {
            header: 'PCD',
            meta: { backgroundColor: '#e1bee7', minWidth: 100 },
          }),
          columnHelper.accessor('submitDate1', {
            header: 'SUBMN Date',
            meta: { backgroundColor: '#e1bee7', minWidth: 120 },
          }),
          columnHelper.accessor('rev1', {
            header: 'Rev',
            meta: { backgroundColor: '#e1bee7', minWidth: 70 },
          }),
          columnHelper.accessor('reviewed1', {
            header: 'Reviewed/Approved',
            meta: { backgroundColor: '#e1bee7', minWidth: 120 },
          }),
        ],
      }),
      // Detail Design - MEP sub-group
      columnHelper.group({
        id: 'detailDesignMepGroup',
        header: 'Detail Design - MEP',
        meta: { backgroundColor: '#ba68c8' },
        columns: [
          columnHelper.accessor('milestone2', {
            header: 'Milestone (MS2) DD Lease Date',
            meta: { backgroundColor: '#e1bee7', minWidth: 150 },
          }),
          columnHelper.accessor('submitDate2', {
            header: 'SUBMN Date',
            meta: { backgroundColor: '#e1bee7', minWidth: 120 },
          }),
          columnHelper.accessor('rev2', {
            header: 'Rev',
            meta: { backgroundColor: '#e1bee7', minWidth: 70 },
          }),
          columnHelper.accessor('approved2', {
            header: 'Approved',
            meta: { backgroundColor: '#e1bee7', minWidth: 120 },
          }),
        ],
      }),
      // Detail Design - ARCH sub-group
      columnHelper.group({
        id: 'detailDesignArchGroup',
        header: 'Detail Design - ARCH',
        meta: { backgroundColor: '#ba68c8' },
        columns: [
          columnHelper.accessor('submitDate3', {
            header: 'SUBMN Date',
            meta: { backgroundColor: '#e1bee7', minWidth: 120 },
          }),
          columnHelper.accessor('rev3', {
            header: 'Rev',
            meta: { backgroundColor: '#e1bee7', minWidth: 70 },
          }),
          columnHelper.accessor('reviewed2', {
            header: 'Reviewed/Approved2',
            meta: { backgroundColor: '#e1bee7', minWidth: 120 },
          }),
          columnHelper.accessor('signageApproved', {
            header: 'Signage Design & Sample Approved',
            meta: { backgroundColor: '#e1bee7', minWidth: 150 },
          }),
          columnHelper.accessor('installed', {
            header: 'Installed',
            meta: { backgroundColor: '#e1bee7', minWidth: 100 },
          }),
        ],
      }),
    ],
  }),

  // TVR - spans 2 rows (no sub-headers)
  columnHelper.group({
    id: 'tvrGroup',
    header: 'TVR',
    meta: {
      backgroundColor: '#d32f2f',
      rowSpan: 2,
    },
    columns: [
      columnHelper.accessor('ntpPiIssued', {
        header: 'NTP/PI Issued',
        meta: { backgroundColor: '#ef5350', minWidth: 120 },
      }),
      columnHelper.accessor('datePaid', {
        header: 'Date Paid',
        meta: { backgroundColor: '#ef5350', minWidth: 100 },
      }),
      columnHelper.accessor('completed', {
        header: 'Completed',
        meta: { backgroundColor: '#ef5350', minWidth: 100 },
      }),
    ],
  }),

  // FIT-OUT STATUS - spans 2 rows (no sub-headers)
  columnHelper.group({
    id: 'fitoutGroup',
    header: 'FIT-OUT STATUS',
    meta: {
      backgroundColor: '#f57c00',
      rowSpan: 2,
    },
    columns: [
      columnHelper.accessor('contractorAppointed', {
        header: 'Contractor Appointed',
        meta: { backgroundColor: '#ffb74d', minWidth: 120 },
      }),
      columnHelper.accessor('siteMobilization', {
        header: 'Site Mobilization NOC Issued',
        meta: { backgroundColor: '#ffb74d', minWidth: 150 },
      }),
      columnHelper.accessor('milestone3', {
        header: 'Milestone (MS3) Lease Est. FO/HO Date',
        meta: { backgroundColor: '#ffb74d', minWidth: 150 },
      }),
      columnHelper.accessor('actualHandover', {
        header: 'Actual Handover Date',
        meta: { backgroundColor: '#ffb74d', minWidth: 120 },
      }),
      columnHelper.accessor('actualStart', {
        header: 'Actual Start On Site',
        meta: { backgroundColor: '#ffb74d', minWidth: 120 },
      }),
      columnHelper.accessor('ceilingClosure', {
        header: 'Ceiling Closure Approval',
        meta: { backgroundColor: '#ffb74d', minWidth: 120 },
      }),
      columnHelper.accessor('finalCeiling', {
        header: 'Final Ceiling & Lighting',
        meta: { backgroundColor: '#ffb74d', minWidth: 120 },
      }),
      columnHelper.accessor('facadeSignage', {
        header: 'Facade + Signage Completion Date',
        meta: { backgroundColor: '#ffb74d', minWidth: 120 },
      }),
      columnHelper.accessor('millworks', {
        header: 'Millworks Completion',
        meta: { backgroundColor: '#ffb74d', minWidth: 120 },
      }),
      columnHelper.accessor('roofEquipment', {
        header: 'Roof Equipment Heavy Lifting',
        meta: { backgroundColor: '#ffb74d', minWidth: 120 },
      }),
    ],
  }),

  // AUTHORITY APPROVAL STATUS - has sub-headers (no rowSpan)
  columnHelper.group({
    id: 'authorityGroup',
    header: 'AUTHORITY APPROVAL STATUS',
    meta: {
      backgroundColor: '#388e3c',
    },
    columns: [
      // CIVIL DEFENSE sub-group
      columnHelper.group({
        id: 'civilDefenseGroup',
        header: 'CIVIL DEFENSE',
        meta: { backgroundColor: '#66bb6a' },
        columns: [
          columnHelper.accessor('flsApproved', {
            header: 'FLS Approved / Comp Cert',
            meta: { backgroundColor: '#a5d6a7', minWidth: 120 },
          }),
          columnHelper.accessor('lpgApproved', {
            header: 'LPG Approved / Comp Cert',
            meta: { backgroundColor: '#a5d6a7', minWidth: 120 },
          }),
          columnHelper.accessor('lpgSupply', {
            header: 'LPG Supply Energized',
            meta: { backgroundColor: '#a5d6a7', minWidth: 120 },
          }),
          columnHelper.accessor('elecMegger', {
            header: 'Elec MEGGER Insp Approved',
            meta: { backgroundColor: '#a5d6a7', minWidth: 120 },
          }),
          columnHelper.accessor('electricityEnergized', {
            header: 'Electricity Energized',
            meta: { backgroundColor: '#a5d6a7', minWidth: 120 },
          }),
        ],
      }),
      // MUNICIPALITY sub-group
      columnHelper.group({
        id: 'municipalityGroup',
        header: 'MUNICIPALITY',
        meta: { backgroundColor: '#66bb6a' },
        columns: [
          columnHelper.accessor('llNocIssued', {
            header: 'LL NOC Issued',
            meta: { backgroundColor: '#a5d6a7', minWidth: 120 },
          }),
          columnHelper.accessor('decorPermit', {
            header: 'Decor Permit Dwg Approved',
            meta: { backgroundColor: '#a5d6a7', minWidth: 120 },
          }),
        ],
      }),
    ],
  }),

  // MISCELLANEOUS - spans 2 rows (no sub-headers)
  columnHelper.group({
    id: 'miscGroup',
    header: 'MISCELLANEOUS',
    meta: {
      backgroundColor: '#5d4037',
      rowSpan: 2,
    },
    columns: [
      columnHelper.accessor('siteProgress', {
        header: '% Site Progress',
        meta: { backgroundColor: '#8d6e63', minWidth: 100 },
      }),
      columnHelper.accessor('buildingOpening', {
        header: 'Building Opening Date',
        meta: { backgroundColor: '#8d6e63', minWidth: 120 },
      }),
      columnHelper.accessor('fitoutCompletion', {
        header: 'Fit-out Completion Date',
        meta: { backgroundColor: '#8d6e63', minWidth: 120 },
      }),
      columnHelper.accessor('commentsDelivery', {
        header: 'Comments (Delivery)',
        meta: { backgroundColor: '#8d6e63', minWidth: 150 },
      }),
      columnHelper.accessor('commentsDesign', {
        header: 'Comments (Design Summary)',
        meta: { backgroundColor: '#8d6e63', minWidth: 150 },
      }),
      columnHelper.accessor('hoardingStatus', {
        header: 'Hoarding Status',
        meta: { backgroundColor: '#8d6e63', minWidth: 120 },
      }),
    ],
  }),
];


// Safe property accessor with temporary placeholder values
const safeGet = (obj: any, path: string, defaultValue: string = '') => {
  const keys = path.split('.');
  let current = obj;
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      console.warn(`Missing property: ${path} in object`, obj);
      return defaultValue;
    }
  }
  
  // If the value exists but is empty, provide temporary placeholder
  if (current === '' || current === null || current === undefined) {
    return getTemporaryPlaceholder(path);
  }
  
  return current ?? defaultValue;
};

// Temporary placeholder values for empty fields
const getTemporaryPlaceholder = (path: string): string => {
  const placeholders: Record<string, string> = {
    'LEASING_INFORMATION.TCDMM_MEP': 'LM/SD',
    'LEASING_INFORMATION.PTLF_Received': '2024-01-15',
    'LEASING_INFORMATION.FORM_1_Received': '2024-01-20',
    'LEASING_INFORMATION.Fit_Out_Days': '90',
    'LEASING_INFORMATION.NLA_LOD_SQM': '200.0',
    'LEASING_INFORMATION.Contact_TAR': '2024-02-01',
    'KICK_OFF.ARCH_KOM': '2024-02-15',
    'KICK_OFF.MEP_KOM': '2024-02-20',
    'KICK_OFF.Designer_Appointed': '2024-01-25',
    'DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.PCD': '2024-03-01',
    'DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.SUBMN_date': '2024-03-05',
    'DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.Rev': 'R1',
    'DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.Reviewed_Approved': '2024-03-10',
    'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.Milestone_MS2_DD_Lease_Date': '2024-04-01',
    'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.SUBMN_date': '2024-04-05',
    'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.Rev': 'R1',
    'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.Approved': '2024-04-10',
    'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_ARCH.SUBMN_date': '2024-04-12',
    'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_ARCH.Rev': 'R1',
    'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_ARCH.Reviewed_Approved2': '2024-04-15',
    'TVR.Signage_Design_Sample_Approved': '2024-04-20',
    'TVR.Installed': '2024-06-15',
    'TVR.NTP_PI_Issued': '2024-03-15',
    'TVR.Date_Paid': '2024-03-20',
    'TVR.Completed': '2024-03-25',
    'FIT_OUT_STATUS.Contractor_Appointed': '2024-04-01',
    'FIT_OUT_STATUS.Site_Mobilization_NOC_Issued': '2024-04-15',
    'FIT_OUT_STATUS.Milestone_MS3_Lease_Est_FO_HO_Date': '2024-05-01',
    'FIT_OUT_STATUS.Actual_Handover_Date': '2024-05-05',
    'FIT_OUT_STATUS.Actual_Start_On_Site': '2024-05-10',
    'FIT_OUT_STATUS.Ceiling_Closure_Approval': '2024-06-01',
    'FIT_OUT_STATUS.Final_Ceiling_Lighting': '2024-06-10',
    'FIT_OUT_STATUS.Facade_Signage_Comp_Date': '2024-06-20',
    'FIT_OUT_STATUS.Millworks_Completion': '2024-06-25',
    'FIT_OUT_STATUS.Roof_Equipment_Heavy_Lifitng': '2024-07-01',
    'AUTHORITY_APPROVAL_STATUS.sub_groups.CIVIL_DEFENSE.FLS_Approved_Comp_Cert': '2024-05-15',
    'AUTHORITY_APPROVAL_STATUS.sub_groups.CIVIL_DEFENSE.LPG_Approved_Comp_Cert': '2024-05-20',
    'AUTHORITY_APPROVAL_STATUS.sub_groups.CIVIL_DEFENSE.LPG_Supply_Energized': '2024-06-01',
    'AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.Elec_MEGGER_Insp_Approved': '2024-05-25',
    'AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.Electricity_Energized': '2024-06-05',
    'AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.LL_NOC_Issued': '2024-04-25',
    'AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.Decor_Permit_Dwg_Approved': '2024-04-30',
    'MISCELLANEOUS_FIELDS.Fit_out_Completion_Date': '2024-07-15',
    'MISCELLANEOUS_FIELDS.Comments_Delivery': 'In progress',
    'MISCELLANEOUS_FIELDS.Comments_Design_Summary': 'Design under review',
  };
  
  return placeholders[path] || '';
};

export default function MasterTrackerReport({ data }: { data: TrackerData }) {

  const tableRows = useMemo<FlatTrackerData>(() => {
    console.log('Raw API data:', data); // Debug logging
    
    return data.map((row, index) => {
      console.log(`Processing row ${index}:`, row); // Debug each row
      
      return {
      sn: row.SN || 0,
      tcCode: safeGet(row, 'LEASING_INFORMATION.TCDMM_MEP'),
      unitType: safeGet(row, 'LEASING_INFORMATION.Unit_Type'),
      unitNo: safeGet(row, 'LEASING_INFORMATION.Unit_No'),
      shopName: safeGet(row, 'LEASING_INFORMATION.Shop_Trade_Name'),
      zone: safeGet(row, 'LEASING_INFORMATION.Zone'),
      ptlfReceived: safeGet(row, 'LEASING_INFORMATION.PTLF_Received'),
      fitOutDays: safeGet(row, 'LEASING_INFORMATION.Fit_Out_Days'),
      nlaLod: safeGet(row, 'LEASING_INFORMATION.NLA_LOD_SQM'),
      contactTar: safeGet(row, 'LEASING_INFORMATION.Contact_TAR'),
      archKom: safeGet(row, 'KICK_OFF.ARCH_KOM'),
      mepKom: safeGet(row, 'KICK_OFF.MEP_KOM'),
      designerAppointed: safeGet(row, 'KICK_OFF.Designer_Appointed'),
      blank: '',
      pcd: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.PCD'),
      submitDate1: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.SUBMN_date'),
      rev1: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.Rev'),
      reviewed1: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.Reviewed_Approved'),
      milestone2: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.Milestone_MS2_DD_Lease_Date'),
      submitDate2: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.SUBMN_date'),
      rev2: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.Rev'),
      approved2: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.Approved'),
      submitDate3: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_ARCH.SUBMN_date'),
      rev3: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_ARCH.Rev'),
      reviewed2: safeGet(row, 'DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_ARCH.Reviewed_Approved2'),
      signageApproved: safeGet(row, 'TVR.Signage_Design_Sample_Approved'),
      installed: safeGet(row, 'TVR.Installed'),
      ntpPiIssued: safeGet(row, 'TVR.NTP_PI_Issued'),
      datePaid: safeGet(row, 'TVR.Date_Paid'),
      completed: safeGet(row, 'TVR.Completed'),
      contractorAppointed: safeGet(row, 'FIT_OUT_STATUS.Contractor_Appointed'),
      siteMobilization: safeGet(row, 'FIT_OUT_STATUS.Site_Mobilization_NOC_Issued'),
      milestone3: safeGet(row, 'FIT_OUT_STATUS.Milestone_MS3_Lease_Est_FO_HO_Date'),
      actualHandover: safeGet(row, 'FIT_OUT_STATUS.Actual_Handover_Date'),
      actualStart: safeGet(row, 'FIT_OUT_STATUS.Actual_Start_On_Site'),
      ceilingClosure: safeGet(row, 'FIT_OUT_STATUS.Ceiling_Closure_Approval'),
      finalCeiling: safeGet(row, 'FIT_OUT_STATUS.Final_Ceiling_Lighting'),
      facadeSignage: safeGet(row, 'FIT_OUT_STATUS.Facade_Signage_Comp_Date'),
      millworks: safeGet(row, 'FIT_OUT_STATUS.Millworks_Completion'),
      roofEquipment: safeGet(row, 'FIT_OUT_STATUS.Roof_Equipment_Heavy_Lifitng'),
      flsApproved: safeGet(row, 'AUTHORITY_APPROVAL_STATUS.sub_groups.CIVIL_DEFENSE.FLS_Approved_Comp_Cert'),
      lpgApproved: safeGet(row, 'AUTHORITY_APPROVAL_STATUS.sub_groups.CIVIL_DEFENSE.LPG_Approved_Comp_Cert'),
      lpgSupply: safeGet(row, 'AUTHORITY_APPROVAL_STATUS.sub_groups.CIVIL_DEFENSE.LPG_Supply_Energized'),
      elecMegger: safeGet(row, 'AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.Elec_MEGGER_Insp_Approved'),
      electricityEnergized: safeGet(row, 'AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.Electricity_Energized'),
      llNocIssued: safeGet(row, 'AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.LL_NOC_Issued'),
      decorPermit: safeGet(row, 'AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.Decor_Permit_Dwg_Approved'),
      siteProgress: safeGet(row, 'MISCELLANEOUS_FIELDS.Site_Progress'),
      buildingOpening: safeGet(row, 'MISCELLANEOUS_FIELDS.Building_Opening_Date'),
      fitoutCompletion: safeGet(row, 'MISCELLANEOUS_FIELDS.Fit_out_Completion_Date'),
      commentsDelivery: safeGet(row, 'MISCELLANEOUS_FIELDS.Comments_Delivery'),
      commentsDesign: safeGet(row, 'MISCELLANEOUS_FIELDS.Comments_Design_Summary'),
      hoardingStatus: safeGet(row, 'MISCELLANEOUS_FIELDS.Hoarding_Status'),
    };
    });
  }, [data]);

  // Initialize TanStack Table
  const table = useReactTable({
    data: tableRows,
    columns: tanStackColumns,
    getCoreRowModel: getCoreRowModel(),
    // Removed pagination
  });

  // Helper functions for Excel export
  const getLeafColumns = (columns: any[]): any[] => {
    const leafs: any[] = [];
    columns.forEach((col) => {
      if ('columns' in col && col.columns) {
        leafs.push(...getLeafColumns(col.columns));
      } else {
        leafs.push(col);
      }
    });
    return leafs;
  };

  const hasSubHeaders = (column: any): boolean => {
    if (!column.columns) return false;
    return column.columns.some((col: any) => 'columns' in col && col.columns);
  };

  const handleExportExcel = async () => {
    console.log('Excel export button clicked');
    console.log('Data available:', data?.length || 0, 'rows');
    console.log('Table rows:', tableRows?.length || 0);
    
    try {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Master Tracker');
      
      // Get all leaf columns for data structure
      const leafColumns = getLeafColumns(legacyColumnGroups);
      
      // Create multi-level headers by building each row separately
      interface HeaderInfo {
        value: string;
        span: number;
        color: string;
        startCol: number;
      }
      
      const headerRow1: HeaderInfo[] = [];
      const headerRow2: HeaderInfo[] = [];
      const headerRow3: HeaderInfo[] = [];
      
      // Build header structure
      let currentCol = 0;
      legacyColumnGroups.forEach((group) => {
        if ('columns' in group) {
          const groupSpan = getLeafColumns(group.columns).length;
          
          // Add to level 1 (main group)
          headerRow1.push({
            value: group.label,
            span: groupSpan,
            color: group.backgroundColor,
            startCol: currentCol
          });
          
          // Process level 2 (sub-groups) - only if this group has sub-headers
          if (hasSubHeaders(group)) {
            group.columns.forEach((subGroup) => {
              if ('columns' in subGroup) {
                const subSpan = getLeafColumns(subGroup.columns).length;
                headerRow2.push({
                  value: subGroup.label,
                  span: subSpan,
                  color: subGroup.backgroundColor,
                  startCol: currentCol
                });
                
                // Process level 3 (leaf columns)
                subGroup.columns.forEach((leaf) => {
                  headerRow3.push({
                    value: leaf.label,
                    span: 1,
                    color: leaf.backgroundColor || '#FFCB99',
                    startCol: currentCol
                  });
                  currentCol++;
                });
              } else {
                // Direct leaf column
                headerRow2.push({
                  value: subGroup.label,
                  span: 1,
                  color: subGroup.backgroundColor || '#FFCB99',
                  startCol: currentCol
                });
                headerRow3.push({
                  value: subGroup.label,
                  span: 1,
                  color: subGroup.backgroundColor || '#FFCB99',
                  startCol: currentCol
                });
                currentCol++;
              }
            });
          } else {
            // This group spans vertically, so just add its direct columns to level 3
            group.columns.forEach((leaf) => {
              headerRow3.push({
                value: leaf.label,
                span: 1,
                color: leaf.backgroundColor || '#FFCB99',
                startCol: currentCol
              });
              currentCol++;
            });
          }
        }
      });
      
      // Add Level 1 headers with proper merging
      headerRow1.forEach((header) => {
        // Set the main cell value and style
        const cell = worksheet.getCell(1, header.startCol + 1);
        cell.value = header.value;
        cell.style = {
          fill: {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: `FF${header.color.replace('#', '')}` }
          },
          font: { 
            bold: true, 
            size: 14,
            color: { argb: `FF${getContrastText(header.color).replace('#', '')}` }
          },
          alignment: { horizontal: 'center', vertical: 'middle', wrapText: true },
          border: {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' }
          }
        };
        
        // Apply same styling to all cells in the span
        for (let i = 1; i < header.span; i++) {
          const spanCell = worksheet.getCell(1, header.startCol + i + 1);
          spanCell.style = cell.style;
        }
        
        // Merge cells horizontally if span > 1
        if (header.span > 1) {
          try {
            worksheet.mergeCells(1, header.startCol + 1, 1, header.startCol + header.span);
          } catch (e) {
            console.warn('Could not merge Level 1 cells horizontally:', e.message);
          }
        }
        
        // Check if this header should span vertically (no sub-headers)
        const shouldSpanVertically = !hasSubHeaders(legacyColumnGroups.find(g => g.label === header.value));
        if (shouldSpanVertically) {
          // Apply the same styling to row 2 cells
          for (let i = 0; i < header.span; i++) {
            const row2Cell = worksheet.getCell(2, header.startCol + i + 1);
            row2Cell.style = cell.style;
          }
          
          try {
            // Merge vertically from row 1 to row 2
            if (header.span === 1) {
              worksheet.mergeCells(1, header.startCol + 1, 2, header.startCol + 1);
            } else {
              worksheet.mergeCells(1, header.startCol + 1, 2, header.startCol + header.span);
            }
          } catch (e) {
            console.warn('Could not merge Level 1 cells vertically:', e.message);
          }
        }
      });
      
      // Add Level 2 headers with proper merging
      headerRow2.forEach((header) => {
        // Set the main cell value and style
        const cell = worksheet.getCell(2, header.startCol + 1);
        cell.value = header.value;
        cell.style = {
          fill: {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: `FF${header.color.replace('#', '')}` }
          },
          font: { 
            bold: true, 
            size: 12,
            color: { argb: `FF${getContrastText(header.color).replace('#', '')}` }
          },
          alignment: { horizontal: 'center', vertical: 'middle', wrapText: true },
          border: {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' }
          }
        };
        
        // Apply same styling to all cells in the span
        for (let i = 1; i < header.span; i++) {
          const spanCell = worksheet.getCell(2, header.startCol + i + 1);
          spanCell.style = cell.style;
        }
        
        // Merge cells if span > 1
        if (header.span > 1) {
          try {
            worksheet.mergeCells(2, header.startCol + 1, 2, header.startCol + header.span);
          } catch (e) {
            console.warn('Could not merge Level 2 cells:', e.message);
          }
        }
      });
      
      // Add Level 3 headers (leaf columns)
      headerRow3.forEach((header) => {
        const cell = worksheet.getCell(3, header.startCol + 1);
        cell.value = header.value;
        cell.style = {
          fill: {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: `FF${header.color.replace('#', '')}` }
          },
          font: { 
            bold: true, 
            size: 11,
            color: { argb: `FF${getContrastText(header.color).replace('#', '')}` }
          },
          alignment: { horizontal: 'center', vertical: 'middle', wrapText: true },
          border: {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' }
          }
        };
      });

      // Add data rows (starting from row 4 since headers are in rows 1-3)
      tableRows.forEach((row, rowIndex) => {
        leafColumns.forEach((col, colIndex) => {
          const cell = worksheet.getCell(4 + rowIndex, colIndex + 1);
          cell.value = row[col.id] || '';
          cell.style = {
            border: {
              top: { style: 'thin' },
              left: { style: 'thin' },
              bottom: { style: 'thin' },
              right: { style: 'thin' }
            },
            alignment: { horizontal: 'center', vertical: 'middle', wrapText: true },
            fill: {
              type: 'pattern',
              pattern: 'solid',
              fgColor: { argb: row[col.id] ? 'FFFDE7' : 'FFFFFF' }
            }
          };
        });
      });

      // Set column widths
      leafColumns.forEach((col, index) => {
        worksheet.getColumn(index + 1).width = col.minWidth ? col.minWidth / 7 : 15;
      });

      // Set row heights for headers
      worksheet.getRow(1).height = 30;
      worksheet.getRow(2).height = 25;
      worksheet.getRow(3).height = 25;

      // Generate and download the file
      console.log('Creating Excel buffer...');
      const buffer = await workbook.xlsx.writeBuffer();
      console.log('Buffer created, size:', buffer.byteLength);
      
      const blob = new Blob([buffer], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'MasterTracker.xlsx';
      link.style.display = 'none';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Cleanup
      setTimeout(() => URL.revokeObjectURL(url), 100);
      
      console.log('Excel file exported successfully');
      
    } catch (error) {
      console.error('Error in Excel export:', error);
      alert('Error exporting Excel file: ' + error.message);
    }
  };

  return (
    <DashboardContent maxWidth="xl">
      <CustomBreadcrumbs
        heading="Master Tracker"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Reports', href: paths.dashboard.root },
          { name: 'Master Tracker' },
        ]}
        action={
          <Button
            variant="contained"
            startIcon={<Iconify icon="eva:download-outline" />}
            onClick={handleExportExcel}
          >
            Export to Excel
          </Button>
        }
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <TableContainer
        sx={{
          height: {
            xs: 'calc(100vh - 280px)', // Mobile: more space for header
            sm: 'calc(100vh - 260px)', // Tablet
            md: 'calc(100vh - 240px)', // Desktop
            lg: 'calc(100vh - 220px)', // Large desktop
          },
          width: '100%',
          overflow: 'scroll', // Force both scrollbars to always show
          border: '1px solid #e0e0e0',
          borderRadius: '4px',
          // Force scrollbars to always be visible
          '&::-webkit-scrollbar': {
            width: '16px',
            height: '16px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#f1f1f1',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#c1c1c1',
            borderRadius: '8px',
            '&:hover': {
              backgroundColor: '#a8a8a8',
            },
          },
          // Firefox
          scrollbarWidth: 'auto',
          scrollbarColor: '#c1c1c1 #f1f1f1',
        }}
      >
          <Table
            size="small"
            stickyHeader={false}
            sx={{
            minWidth: '3000px', // Force horizontal scrolling - increased from 2000px
            width: 'max-content', // Allow table to grow to content size
            marginBottom: '10px', // Increased margin to ensure visibility
            // Apply border to all cells uniformly with separate borders
            borderCollapse: 'separate',
            borderSpacing: 0,
            // Sticky header implementation for all 3 levels
            '& thead tr:nth-child(1) th': {
              position: 'sticky',
              top: '0px',
              zIndex: 1000,
              backgroundColor: 'inherit',
            },
            '& thead tr:nth-child(2) th': {
              position: 'sticky',
              top: '48px',
              zIndex: 999,
              backgroundColor: 'inherit',
            },
            '& thead tr:nth-child(3) th': {
              position: 'sticky',
              top: '96px',
              zIndex: 998,
              backgroundColor: 'inherit',
            },
            '& th, & td': {
              border: '1px solid #bdbdbd',
              borderTop: '0',
              borderLeft: '0',
            },
            // First row top border
            '& thead tr:first-child th': {
              borderTop: '1px solid #bdbdbd',
            },
            // First column left border
            '& th:first-child, & td:first-child': {
              borderLeft: '1px solid #bdbdbd',
            },
            // Outer table border
            outline: '1px solid #bdbdbd',
          }}
        >
          <TableHead>
            {renderTanStackHeaders(table.getHeaderGroups())}
          </TableHead>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} hover>
                {row.getVisibleCells().map((cell) => (
                  <StyledTableCell
                    key={cell.id}
                    data-has-value={
                      cell.getValue() !== undefined && cell.getValue() !== '' ? 'true' : 'false'
                    }
                  >
                    {cell.getValue() !== undefined && cell.getValue() !== '' 
                      ? flexRender(cell.column.columnDef.cell, cell.getContext()) 
                      : null}
                  </StyledTableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </DashboardContent>
  );
}
