'use client';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  // styled,
  IconButton,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useState, type ReactElement, useRef, useMemo } from 'react';
import React from 'react';
import { DashboardContent } from 'src/layouts/dashboard';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';
import { FlatTrackerData, TrackerData } from 'src/types/tracker';
import { s } from '@fullcalendar/core/internal-common';
import * as XLSX from 'xlsx';

// Add these styled components at the top level
const Level1Header = styled(TableCell)({
  backgroundColor: '#FF9902',
  color: 'black',
  padding: '16px 8px',
  border: '1px solid #e0e0e0',
  textAlign: 'center',
  whiteSpace: 'pre-line',
  fontSize: '1.1rem',
  textTransform: 'uppercase',
  fontWeight: 700,
  position: 'sticky',
  zIndex: 2,
  '&.MuiTableCell-stickyHeader': {
    backgroundColor: '#FF9902',
  },
});

const Level2Header = styled(TableCell)({
  backgroundColor: '#06C',
  color: 'white',
  padding: '12px 8px',
  border: '1px solid #e0e0e0',
  textAlign: 'center',
  whiteSpace: 'pre-line',
  fontSize: '1rem',
  fontWeight: 600,
  position: 'sticky',
  zIndex: 2,

  '&.MuiTableCell-stickyHeader': {
    backgroundColor: '#06C',
  },
});

const Level3Header = styled(TableCell)({
  backgroundColor: '#FFCB99',
  color: 'black',
  padding: '8px',
  border: '1px solid #e0e0e0',
  textAlign: 'center',
  whiteSpace: 'nowrap',
  fontSize: '0.9rem',
  fontWeight: 500,
  position: 'sticky',
  zIndex: 2,

  '&.MuiTableCell-stickyHeader': {
    backgroundColor: '#FFCB99',
  },
});

// Remove unused header styles and keep only what we need
const StyledTableCell = styled(TableCell)({
  paddingTop: '8px',
  paddingBottom: '8px',
  paddingLeft: '12px',
  paddingRight: '12px',
  border: '1px solid #e0e0e0',
  whiteSpace: 'nowrap',

  textAlign: 'center',
  '&': {
    backgroundColor: 'inherit',
    border: '1px solid #e0e0e0',
  },
  '&[data-has-value="true"]': {
    backgroundColor: '#FFFDE7',
  },
});

const StyledLevel3 = styled(TableCell)(({ theme }) => ({
  whiteSpace: 'nowrap',
}));

// Define the column structure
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

const columnGroups: ColumnGroup[] = [
  {
    id: 'leasing',
    label: 'LEASING INFORMATION',
    backgroundColor: '#FF9902',
    columns: [
      {
        id: 'sn',
        label: 'SN.',
        backgroundColor: '#FFCB99',
        minWidth: 50,
      },
      {
        id: 'tcCode',
        label: 'TC/DM/MEP',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
      {
        id: 'unitType',
        label: 'Unit Type',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
      {
        id: 'unitNo',
        label: 'Unit No.',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
      {
        id: 'shopName',
        label: 'Shop/Trade Name',
        backgroundColor: '#FFCB99',
        minWidth: 150,
      },
      {
        id: 'zone',
        label: 'Zone',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
      {
        id: 'ptlfReceived',
        label: 'PTLF Received',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'fitOutDays',
        label: 'Fit-Out Days',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
      {
        id: 'nlaLod',
        label: 'NLA LOD (SQM)',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
    ],
  },
  {
    id: 'kickoff',
    label: 'KICK-OFF',
    backgroundColor: '#FC0',
    columns: [
      {
        id: 'contactTar',
        label: 'Contact TAR',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
      {
        id: 'archKom',
        label: 'ARCH KOM',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
      {
        id: 'mepKom',
        label: 'MEP KOM',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
    ],
  },
  {
    id: 'design',
    label: 'DESIGN APPROVAL STATUS',
    backgroundColor: '#06C',
    columns: [
      {
        id: 'conceptDesign',
        label: 'Concept Design',
        backgroundColor: '#06C',
        columns: [
          {
            id: 'designerAppointed',
            label: 'Designer Appointed',
            backgroundColor: '#FFCB99',
            minWidth: 150,
          },
          {
            id: 'blank',
            label: 'Blank',
            backgroundColor: '#FFCB99',
            minWidth: 100,
          },
          {
            id: 'pcd',
            label: 'PCD',
            backgroundColor: '#FFCB99',
            minWidth: 100,
          },
          {
            id: 'submitDate1',
            label: 'SUBMN Date',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
          {
            id: 'rev1',
            label: 'Rev',
            backgroundColor: '#FFCB99',
            minWidth: 70,
          },
          {
            id: 'reviewed1',
            label: 'Reviewed/Approved',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
        ],
      },
      {
        id: 'detailDesignMep',
        label: 'Detail Design - MEP',
        backgroundColor: '#06C',
        columns: [
          {
            id: 'milestone2',
            label: 'Milestone (MS2) DD Lease Date',
            backgroundColor: '#FFCB99',
            minWidth: 150,
          },
          {
            id: 'submitDate2',
            label: 'SUBMN Date',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
          {
            id: 'rev2',
            label: 'Rev',
            backgroundColor: '#FFCB99',
            minWidth: 70,
          },
          {
            id: 'approved2',
            label: 'Approved',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
        ],
      },
      {
        id: 'detailDesignArch',
        label: 'Detail Design - ARCH',
        backgroundColor: '#06C',
        columns: [
          {
            id: 'submitDate3',
            label: 'SUBMN Date',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
          {
            id: 'rev3',
            label: 'Rev',
            backgroundColor: '#FFCB99',
            minWidth: 70,
          },
          {
            id: 'reviewed2',
            label: 'Reviewed/Approved2',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
          {
            id: 'signageApproved',
            label: 'Signage Design & Sample Approved',
            backgroundColor: '#FFCB99',
            minWidth: 150,
          },
          {
            id: 'installed',
            label: 'Installed',
            backgroundColor: '#FFCB99',
            minWidth: 100,
          },
        ],
      },
    ],
  },
  {
    id: 'tvr',
    label: 'TVR',
    backgroundColor: '#FF8080',
    columns: [
      {
        id: 'ntpPiIssued',
        label: 'NTP/PI Issued',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'datePaid',
        label: 'Date Paid',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
      {
        id: 'completed',
        label: 'Completed',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
    ],
  },
  {
    id: 'fitout',
    label: 'FIT-OUT STATUS',
    backgroundColor: '#FFFE99',
    columns: [
      {
        id: 'contractorAppointed',
        label: 'Contractor Appointed',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'siteMobilization',
        label: 'Site Mobilization NOC Issued',
        backgroundColor: '#FFCB99',
        minWidth: 150,
      },
      {
        id: 'milestone3',
        label: 'Milestone (MS3) Lease Est. FO/HO Date',
        backgroundColor: '#FFCB99',
        minWidth: 150,
      },
      {
        id: 'actualHandover',
        label: 'Actual Handover Date',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'actualStart',
        label: 'Actual Start On Site',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'ceilingClosure',
        label: 'Ceiling Closure Approval',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'finalCeiling',
        label: 'Final Ceiling & Lighting',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'facadeSignage',
        label: 'Facade + Signage Completion Date',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'millworks',
        label: 'Millworks Completion',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'roofEquipment',
        label: 'Roof Equipment Heavy Lifting',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
    ],
  },
  {
    id: 'authority',
    label: 'AUTHORITY APPROVAL STATUS',
    backgroundColor: '#800080',
    columns: [
      {
        id: 'civilDefense',
        label: 'CIVIL DEFENSE',
        backgroundColor: '#800080',
        columns: [
          {
            id: 'flsApproved',
            label: 'FLS Approved / Comp Cert',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
          {
            id: 'lpgApproved',
            label: 'LPG Approved / Comp Cert',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
          {
            id: 'lpgSupply',
            label: 'LPG Supply Energized',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
          {
            id: 'elecMegger',
            label: 'Elec MEGGER Insp Approved',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
          {
            id: 'electricityEnergized',
            label: 'Electricity Energized',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
        ],
      },
      {
        id: 'municipality',
        label: 'MUNICIPALITY',
        backgroundColor: '#800080',
        columns: [
          {
            id: 'llNocIssued',
            label: 'LL NOC Issued',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
          {
            id: 'decorPermit',
            label: 'Decor Permit Dwg Approved',
            backgroundColor: '#FFCB99',
            minWidth: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'blank',
    label: 'BLANK',
    backgroundColor: '#FFFE99',
    columns: [
      {
        id: 'siteProgress',
        label: '% Site Progress',
        backgroundColor: '#FFCB99',
        minWidth: 100,
      },
      {
        id: 'buildingOpening',
        label: 'Building Opening Date',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'fitoutCompletion',
        label: 'Fit-out Completion Date',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
      {
        id: 'commentsDelivery',
        label: 'Comments (Delivery)',
        backgroundColor: '#FFCB99',
        minWidth: 150,
      },
      {
        id: 'commentsDesign',
        label: 'Comments (Design Summary)',
        backgroundColor: '#FFCB99',
        minWidth: 150,
      },
      {
        id: 'hoardingStatus',
        label: 'Hoarding Status',
        backgroundColor: '#FFCB99',
        minWidth: 120,
      },
    ],
  },
];

// Interface for row data
interface RowData {
  [key: string]: string | number;
}

// Helper function to get all leaf columns
const getLeafColumns = (columns: (ColumnGroup | Column)[]): Column[] => {
  const leafColumns: Column[] = [];
  columns.forEach((col) => {
    if ('columns' in col) {
      leafColumns.push(...getLeafColumns(col.columns));
    } else {
      leafColumns.push(col);
    }
  });
  return leafColumns;
};

// Helper function to check if a column group has sub-headers
const hasSubHeaders = (col: ColumnGroup): boolean => {
  return col.columns.some((subCol) => 'columns' in subCol);
};

// Update the header rendering
const renderHeaderRows = (columns: (ColumnGroup | Column)[]): ReactElement[] => {
  const rows: ReactElement[] = [];

  // First row: Main headers
  rows.push(
    <TableRow key="header-row-0">
      {columns.map((col) => {
        if ('columns' in col) {
          const colSpan = getLeafColumns(col.columns).length;
          const shouldSpanTwoRows = !hasSubHeaders(col);
          return (
            <Level1Header key={col.id} colSpan={colSpan} rowSpan={shouldSpanTwoRows ? 2 : 1}>
              {col.label}
            </Level1Header>
          );
        }
        return null;
      })}
    </TableRow>
  );

  // Second row: Sub-headers and leaf headers for sections without sub-headers
  rows.push(
    <TableRow key="header-row-1">
      {columns.map((col) =>
        'columns' in col
          ? col.columns.map((subCol) => {
              if ('columns' in subCol) {
                // Level 2 headers (like "Concept Design")
                const colSpan = getLeafColumns(subCol.columns).length;
                return (
                  <Level2Header key={subCol.id} colSpan={colSpan}>
                    {subCol.label}
                  </Level2Header>
                );
              }
              return null;
            })
          : null
      )}
    </TableRow>
  );

  // Third row: Leaf headers for sections with sub-headers
  rows.push(
    <TableRow key="header-row-2">
      {columns.map((col) =>
        'columns' in col
          ? col.columns.map((subCol) =>
              'columns' in subCol ? (
                subCol.columns.map((leafCol) => (
                  <Level3Header key={leafCol.id}>{leafCol.label}</Level3Header>
                ))
              ) : (
                <Level3Header
                  key={subCol.id}
                  sx={{
                    backgroundColor: subCol.backgroundColor,
                    minWidth: (subCol as Column).minWidth,
                  }}
                >
                  {subCol.label}
                </Level3Header>
              )
            )
          : null
      )}
    </TableRow>
  );

  return rows;
};

// Complete sample data
const sampleRows: FlatTrackerData = [
  {
    sn: 1,
    tcCode: 'VG/PG-SG/CD',
    unitType: 'Line',
    unitNo: 'GF01',
    shopName: 'Zegna',
    zone: 'A',
    ptlfReceived: 'Yes',
    fitOutDays: 90,
    nlaLod: 293.56,
    contactTar: '25-Feb-22',
    archKom: '7-Mar-22',
    mepKom: '4-Oct-22',
    designerAppointed: '2-Mar-22',
    blank: '',
    pcd: '4-Mar-23',
    submitDate1: '30-Oct-22',
    rev1: 2,
    reviewed1: '30-Jan-23',
    milestone2: '15-Mar-23',
    submitDate2: '15-Mar-23',
    rev2: 4,
    approved2: '14-Jul-23',
    submitDate3: '14-Jul-23',
    rev3: 1,
    reviewed2: '16-Jul-23',
    signageApproved: '20-Jul-23',
    installed: '15-Oct-24',
    ntpPiIssued: '12-Jan-24',
    datePaid: '30-Jun-24',
    completed: '8-Jul-24',
    contractorAppointed: '1-Aug-23',
    siteMobilization: '5-Aug-23',
    milestone3: '15-Aug-23',
    actualHandover: '20-Aug-23',
    actualStart: '25-Aug-23',
    ceilingClosure: '10-Sep-23',
    finalCeiling: '15-Sep-23',
    facadeSignage: '20-Sep-23',
    millworks: '25-Sep-23',
    roofEquipment: '30-Sep-23',
    flsApproved: '5-Oct-23',
    lpgApproved: '10-Oct-23',
    lpgSupply: '15-Oct-23',
    elecMegger: '20-Oct-23',
    electricityEnergized: '25-Oct-23',
    llNocIssued: '30-Oct-23',
    decorPermit: '5-Nov-23',
    siteProgress: '95%',
    buildingOpening: '1-Dec-23',
    fitoutCompletion: '15-Dec-23',
    commentsDelivery: 'On track',
    commentsDesign: 'Approved',
    hoardingStatus: 'Complete',
  },
  {
    sn: 2,
    tcCode: 'VG/PG-SG/CD',
    unitType: 'Line',
    unitNo: 'GF02',
    shopName: 'Louis Vuitton',
    zone: 'B',
    ptlfReceived: 'Yes',
    fitOutDays: 120,
    nlaLod: 450.75,
    contactTar: '15-Mar-22',
    archKom: '22-Mar-22',
    mepKom: '12-Oct-22',
    designerAppointed: 'Yes',
    blank: '',
    pcd: 'Yes',
    submitDate1: '15-Mar-22',
    rev1: 'B',
    reviewed1: 'Approved',
    milestone2: '25-Mar-22',
    submitDate2: '25-Mar-22',
    rev2: 'B',
    approved2: 'Approved',
    submitDate3: '30-Mar-22',
    rev3: 'C',
    reviewed2: 'Approved',
    signageApproved: 'Yes',
    installed: 'Yes',
    ntpPiIssued: '15-Jan-24',
    datePaid: '02-Jul-24',
    completed: '10-Jul-24',
    contractorAppointed: '05-Aug-23',
    siteMobilization: '10-Aug-23',
    milestone3: '20-Aug-23',
    actualHandover: '25-Aug-23',
    actualStart: '30-Aug-23',
    ceilingClosure: '15-Sep-23',
    finalCeiling: '20-Sep-23',
    facadeSignage: '25-Sep-23',
    millworks: '30-Sep-23',
    roofEquipment: '05-Oct-23',
    flsApproved: '10-Oct-23',
    lpgApproved: '15-Oct-23',
    lpgSupply: '20-Oct-23',
    elecMegger: '25-Oct-23',
    electricityEnergized: '30-Oct-23',
    llNocIssued: '05-Nov-23',
    decorPermit: '10-Nov-23',
    siteProgress: '90%',
    buildingOpening: '05-Dec-23',
    fitoutCompletion: '20-Dec-23',
    commentsDelivery: 'On Schedule',
    commentsDesign: 'Approved',
    hoardingStatus: 'In Progress',
  },
  {
    sn: 3,
    tcCode: 'VG/PG-SG/CD',
    unitType: 'Line',
    unitNo: 'GF03',
    shopName: 'Cartier',
    zone: 'A',
    ptlfReceived: 'Yes',
    fitOutDays: 100,
    nlaLod: 380.25,
    contactTar: '20-Mar-22',
    archKom: '27-Mar-22',
    mepKom: '15-Oct-22',
    designerAppointed: 'Yes',
    blank: '',
    pcd: 'Yes',
    submitDate1: '20-Mar-22',
    rev1: 'A',
    reviewed1: 'Approved',
    milestone2: '30-Mar-22',
    submitDate2: '30-Mar-22',
    rev2: 'A',
    approved2: 'Approved',
    submitDate3: '05-Apr-22',
    rev3: 'B',
    reviewed2: 'Approved',
    signageApproved: 'Yes',
    installed: 'Yes',
    ntpPiIssued: '18-Jan-24',
    datePaid: '05-Jul-24',
    completed: '12-Jul-24',
    contractorAppointed: '08-Aug-23',
    siteMobilization: '12-Aug-23',
    milestone3: '22-Aug-23',
    actualHandover: '27-Aug-23',
    actualStart: '01-Sep-23',
    ceilingClosure: '18-Sep-23',
    finalCeiling: '22-Sep-23',
    facadeSignage: '27-Sep-23',
    millworks: '02-Oct-23',
    roofEquipment: '07-Oct-23',
    flsApproved: '12-Oct-23',
    lpgApproved: '17-Oct-23',
    lpgSupply: '22-Oct-23',
    elecMegger: '27-Oct-23',
    electricityEnergized: '01-Nov-23',
    llNocIssued: '07-Nov-23',
    decorPermit: '12-Nov-23',
    siteProgress: '85%',
    buildingOpening: '08-Dec-23',
    fitoutCompletion: '22-Dec-23',
    commentsDelivery: 'Delayed',
    commentsDesign: 'Under Review',
    hoardingStatus: 'Complete',
  },
  {
    sn: 4,
    tcCode: 'VG/PG-SG/CD',
    unitType: 'Line',
    unitNo: 'GF04',
    shopName: 'Gucci',
    zone: 'C',
    ptlfReceived: 'Yes',
    fitOutDays: 110,
    nlaLod: 420.5,
    contactTar: '25-Mar-22',
    archKom: '01-Apr-22',
    mepKom: '18-Oct-22',
    designerAppointed: 'Yes',
    blank: '',
    pcd: 'Yes',
    submitDate1: '25-Mar-22',
    rev1: 'C',
    reviewed1: 'Approved',
    milestone2: '02-Apr-22',
    submitDate2: '02-Apr-22',
    rev2: 'B',
    approved2: 'Approved',
    submitDate3: '08-Apr-22',
    rev3: 'A',
    reviewed2: 'Approved',
    signageApproved: 'Yes',
    installed: 'No',
    ntpPiIssued: '20-Jan-24',
    datePaid: '08-Jul-24',
    completed: '15-Jul-24',
    contractorAppointed: '10-Aug-23',
    siteMobilization: '15-Aug-23',
    milestone3: '25-Aug-23',
    actualHandover: '30-Aug-23',
    actualStart: '05-Sep-23',
    ceilingClosure: '20-Sep-23',
    finalCeiling: '25-Sep-23',
    facadeSignage: '30-Sep-23',
    millworks: '05-Oct-23',
    roofEquipment: '10-Oct-23',
    flsApproved: '15-Oct-23',
    lpgApproved: '20-Oct-23',
    lpgSupply: '25-Oct-23',
    elecMegger: '30-Oct-23',
    electricityEnergized: '05-Nov-23',
    llNocIssued: '10-Nov-23',
    decorPermit: '15-Nov-23',
    siteProgress: '80%',
    buildingOpening: '10-Dec-23',
    fitoutCompletion: '25-Dec-23',
    commentsDelivery: 'On track',
    commentsDesign: 'Approved',
    hoardingStatus: 'In Progress',
  },
];

export default function MasterTrackerReport({ data }: { data: TrackerData }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const leafColumns = getLeafColumns(columnGroups);

  const tableRows = useMemo<FlatTrackerData>(() => {
    return data.map((row, index) => ({
      sn: row.SN,
      tcCode: row.LEASING_INFORMATION.TCDMM_MEP,
      unitType: row.LEASING_INFORMATION.Unit_Type,
      unitNo: row.LEASING_INFORMATION.Unit_No,
      shopName: row.LEASING_INFORMATION.Shop_Trade_Name,
      zone: row.LEASING_INFORMATION.Zone,
      ptlfReceived: row.LEASING_INFORMATION.PTLF_Received,
      fitOutDays: row.LEASING_INFORMATION.Fit_Out_Days,
      nlaLod: row.LEASING_INFORMATION.NLA_LOD_SQM,
      contactTar: row.LEASING_INFORMATION.Contact_TAR,
      archKom: row.KICK_OFF.ARCH_KOM,
      mepKom: row.KICK_OFF.MEP_KOM,
      designerAppointed: row.KICK_OFF.Designer_Appointed,
      blank: '',
      pcd: row.DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.PCD,
      submitDate1: row.DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.SUBMN_date,
      rev1: row.DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.Rev,
      reviewed1: row.DESIGN_APPROVAL_STATUS.sub_groups.Concept_Design.Reviewed_Approved,
      milestone2:
        row.DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.Milestone_MS2_DD_Lease_Date,
      submitDate2: row.DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.SUBMN_date,
      rev2: row.DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.Rev,
      approved2: row.DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_MEP.Approved,
      submitDate3: row.DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_ARCH.SUBMN_date,
      rev3: row.DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_ARCH.Rev,
      reviewed2: row.DESIGN_APPROVAL_STATUS.sub_groups.Detail_Design_ARCH.Reviewed_Approved2,
      signageApproved: row.TVR.Signage_Design_Sample_Approved,
      installed: row.TVR.Installed,
      ntpPiIssued: row.TVR.NTP_PI_Issued,
      datePaid: row.TVR.Date_Paid,
      completed: row.TVR.Completed,
      contractorAppointed: row.FIT_OUT_STATUS.Contractor_Appointed,
      siteMobilization: row.FIT_OUT_STATUS.Site_Mobilization_NOC_Issued,
      milestone3: row.FIT_OUT_STATUS.Milestone_MS3_Lease_Est_FO_HO_Date,
      actualHandover: row.FIT_OUT_STATUS.Actual_Handover_Date,
      actualStart: row.FIT_OUT_STATUS.Actual_Start_On_Site,
      ceilingClosure: row.FIT_OUT_STATUS.Ceiling_Closure_Approval,
      finalCeiling: row.FIT_OUT_STATUS.Final_Ceiling_Lighting,
      facadeSignage: row.FIT_OUT_STATUS.Facade_Signage_Comp_Date,
      millworks: row.FIT_OUT_STATUS.Millworks_Completion,
      roofEquipment: row.FIT_OUT_STATUS.Roof_Equipment_Heavy_Lifitng,
      flsApproved: row.AUTHORITY_APPROVAL_STATUS.sub_groups.CIVIL_DEFENSE.FLS_Approved_Comp_Cert,
      lpgApproved: row.AUTHORITY_APPROVAL_STATUS.sub_groups.CIVIL_DEFENSE.LPG_Approved_Comp_Cert,
      lpgSupply: row.AUTHORITY_APPROVAL_STATUS.sub_groups.CIVIL_DEFENSE.LPG_Supply_Energized,
      elecMegger: row.AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.Elec_MEGGER_Insp_Approved,
      electricityEnergized:
        row.AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.Electricity_Energized,
      llNocIssued: row.AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.LL_NOC_Issued,
      decorPermit: row.AUTHORITY_APPROVAL_STATUS.sub_groups.MUNICIPALITY.Decor_Permit_Dwg_Approved,
      siteProgress: row.MISCELLANEOUS_FIELDS.Site_Progress,
      buildingOpening: row.MISCELLANEOUS_FIELDS.Building_Opening_Date,
      fitoutCompletion: row.MISCELLANEOUS_FIELDS.Fit_out_Completion_Date,
      commentsDelivery: row.MISCELLANEOUS_FIELDS.Comments_Delivery,
      commentsDesign: row.MISCELLANEOUS_FIELDS.Comments_Design_Summary,
      hoardingStatus: row.MISCELLANEOUS_FIELDS.Hoarding_Status,
    }));
  }, [data]);

  const handleExportExcel = () => {
    // Helper function to convert hex to ARGB format that works in all Excel versions
    const hexToARGB = (hex: string) => {
      // Add alpha channel (FF) and remove # if present
      return 'FF' + hex.replace('#', '');
    };

    // Create arrays for each header row
    const headerLevel1: any[] = [];
    const headerLevel2: any[] = [];
    const headerLevel3: any[] = [];
    const merges: XLSX.Range[] = [];

    let colIndex = 0;

    // Process Level 1 headers (main groups)
    columnGroups.forEach((col) => {
      if ('columns' in col) {
        const colSpan = getLeafColumns(col.columns).length;
        const shouldSpanTwoRows = !hasSubHeaders(col);
        const startCol = colIndex;

        // Add header cell
        headerLevel1.push({
          v: col.label,
          s: {
            fill: {
              patternType: 'solid', // Add this line
              fgColor: { rgb: hexToARGB(col.backgroundColor) },
            },
            font: { bold: true, sz: 14 },
            alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
            border: {
              top: { style: 'thin' },
              left: { style: 'thin' },
              bottom: { style: 'thin' },
              right: { style: 'thin' },
            },
          },
        });

        // Add merge for this cell spanning multiple columns
        if (colSpan > 1) {
          merges.push({
            s: { r: 0, c: startCol },
            e: { r: 0, c: startCol + colSpan - 1 },
          });
        }

        // If no sub-headers, merge two rows vertically
        if (shouldSpanTwoRows) {
          merges.push({
            s: { r: 0, c: startCol },
            e: { r: 1, c: startCol + colSpan - 1 },
          });
        }

        // Fill empty cells in level 1 for this span
        for (let i = 1; i < colSpan; i++) {
          headerLevel1.push(null);
        }

        // Process Level 2 headers
        let level2ColIndex = colIndex;
        if (!shouldSpanTwoRows) {
          col.columns.forEach((subCol) => {
            if ('columns' in subCol) {
              const subColSpan = getLeafColumns(subCol.columns).length;
              const startSubCol = level2ColIndex;

              // Add sub-header cell
              headerLevel2.push({
                v: subCol.label,
                s: {
                  fill: {
                    patternType: 'solid', // Add this line
                    fgColor: { rgb: hexToARGB(subCol.backgroundColor) },
                  },
                  font: { bold: true, color: { rgb: 'FFFFFFFF' }, sz: 12 },
                  alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
                  border: {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' },
                  },
                },
              });

              // Add merge for this cell spanning multiple columns
              if (subColSpan > 1) {
                merges.push({
                  s: { r: 1, c: startSubCol },
                  e: { r: 1, c: startSubCol + subColSpan - 1 },
                });
              }

              // Fill empty cells in level 2 for this span
              for (let i = 1; i < subColSpan; i++) {
                headerLevel2.push(null);
              }

              // Process Level 3 headers (leaf columns)
              subCol.columns.forEach((leafCol) => {
                headerLevel3.push({
                  v: leafCol.label,
                  s: {
                    fill: {
                      patternType: 'solid', // Add this line
                      fgColor: { rgb: hexToARGB(leafCol.backgroundColor || '#FFCB99') },
                    },
                    font: { bold: true, sz: 11 },
                    alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
                    border: {
                      top: { style: 'thin' },
                      left: { style: 'thin' },
                      bottom: { style: 'thin' },
                      right: { style: 'thin' },
                    },
                  },
                });
              });

              level2ColIndex += subColSpan;
            } else {
              // For direct columns in level 2
              headerLevel2.push({
                v: subCol.label,
                s: {
                  fill: {
                    fgColor: {
                      rgb: hexToARGB(subCol.backgroundColor || '#FFCB99'),
                    },
                  },
                  font: { bold: true, sz: 11 },
                  alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
                  border: {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' },
                  },
                },
              });

              // Add level 3 empty placeholder to maintain alignment
              headerLevel3.push({
                v: subCol.label,
                s: {
                  fill: {
                    fgColor: { rgb: (subCol.backgroundColor || '#FFCB99').replace('#', '') },
                  },
                  font: { bold: true, sz: 11 },
                  alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
                  border: {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' },
                  },
                },
              });

              // Merge from level 2 to level 3 for this cell
              merges.push({
                s: { r: 1, c: level2ColIndex },
                e: { r: 2, c: level2ColIndex },
              });

              level2ColIndex++;
            }
          });
        } else {
          // For level 1 headers that span two rows, add empty placeholders in level 2
          for (let i = 0; i < colSpan; i++) {
            headerLevel2.push(null);

            // Add level 3 header directly for these columns
            const leafCol = getLeafColumns([col])[i];
            headerLevel3.push({
              v: leafCol.label,
              s: {
                fill: { fgColor: { rgb: (leafCol.backgroundColor || '#FFCB99').replace('#', '') } },
                font: { bold: true, sz: 11 },
                alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
                border: {
                  top: { style: 'thin' },
                  left: { style: 'thin' },
                  bottom: { style: 'thin' },
                  right: { style: 'thin' },
                },
              },
            });
          }
        }

        colIndex += colSpan;
      }
    });

    // Fill in any missing level 2 and 3 headers with null
    // This ensures alignment with level 1
    while (headerLevel2.length < headerLevel1.length) {
      headerLevel2.push(null);
    }
    while (headerLevel3.length < headerLevel1.length) {
      headerLevel3.push(null);
    }

    // Format data rows with styling
    const styledDataRows = tableRows.map((row) => {
      return leafColumns.map((col) => ({
        v: row[col.id],
        s: {
          border: {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' },
          },
          alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
          fill:
            row[col.id] !== undefined && row[col.id] !== ''
              ? { patternType: 'solid', fgColor: { rgb: 'FFFDE7' } } // Add patternType here
              : { patternType: 'solid', fgColor: { rgb: 'FFFFFF' } }, // And here
        },
      }));
    });

    // Combine all rows
    const allRows = [headerLevel1, headerLevel2, headerLevel3, ...styledDataRows];

    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(allRows);

    // Apply all the merges
    ws['!merges'] = merges;

    // Set column widths to match table
    const colWidths = leafColumns.map((col) => ({
      wch: col.minWidth ? Math.floor(col.minWidth / 7) : 15, // rough estimate of character width
    }));
    ws['!cols'] = colWidths;

    // Create workbook and add worksheet
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'MasterTracker');

    // Write file
    XLSX.writeFile(wb, 'MasterTracker.xlsx');
  };

  return (
    <DashboardContent maxWidth="xl">
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: { xs: 3, md: 5 } }}
      >
        <Typography variant="h4">Master Tracker</Typography>
        <IconButton onClick={() => {}}>
          <Iconify icon="eva:expand-outline" width={20} />
        </IconButton>
      </Stack>
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table
            stickyHeader
            size="small"
            sx={{
              borderCollapse: 'collapse',
              '& .MuiTableCell-stickyHeader': {
                background: 'none !important',
              },
              '& .MuiTableCell-head': {
                background: 'none !important',
              },
              '& .Level1Header': {
                backgroundColor: '#FF9902 !important',
                color: 'black',
                padding: '16px 8px',
                border: '1px solid #e0e0e0',
                textAlign: 'center',
                whiteSpace: 'pre-line',
                fontSize: '1.1rem',
                textTransform: 'uppercase',
                fontWeight: 700,
              },
              '& .Level2Header': {
                backgroundColor: '#06C !important',
                color: 'white',
                padding: '12px 8px',
                border: '1px solid #e0e0e0',
                textAlign: 'center',
                whiteSpace: 'pre-line',
                fontSize: '1rem',
                fontWeight: 600,
              },
              '& .Level3Header': {
                backgroundColor: '#FFCB99 !important',
                color: 'black',
                padding: '8px',
                border: '1px solid #e0e0e0',
                textAlign: 'center',
                whiteSpace: 'pre-line',
                fontSize: '0.9rem',
                fontWeight: 500,
              },
              '& .MuiTableCell-root': {
                border: '1px solid #e0e0e0 !important',
              },
              '& .MuiTableRow-root': {
                '& > *': {
                  border: '1px solid #e0e0e0',
                },
              },
            }}
          >
            <TableHead>
              <TableRow>
                {columnGroups.map((col) => {
                  if ('columns' in col) {
                    const colSpan = getLeafColumns(col.columns).length;
                    const shouldSpanTwoRows = !hasSubHeaders(col);
                    return (
                      <TableCell
                        key={col.id}
                        colSpan={colSpan}
                        rowSpan={shouldSpanTwoRows ? 2 : 1}
                        className="Level1Header"
                        sx={{
                          backgroundColor: `${col.backgroundColor} !important`,
                          whiteSpace: 'nowrap !important',
                        }}
                      >
                        {col.label}
                      </TableCell>
                    );
                  }
                  return null;
                })}
              </TableRow>
              <TableRow>
                {columnGroups.map((col) =>
                  'columns' in col
                    ? col.columns.map((subCol) => {
                        if ('columns' in subCol) {
                          const colSpan = getLeafColumns(subCol.columns).length;
                          return (
                            <TableCell
                              key={subCol.id}
                              colSpan={colSpan}
                              sx={{ whiteSpace: 'nowrap' }}
                              className="Level2Header"
                            >
                              {subCol.label}
                            </TableCell>
                          );
                        }
                        return null;
                      })
                    : null
                )}
              </TableRow>
              <TableRow>
                {columnGroups.map((col) =>
                  'columns' in col
                    ? col.columns.map((subCol) =>
                        'columns' in subCol ? (
                          subCol.columns.map((leafCol) => (
                            <TableCell key={leafCol.id} className="Level3Header">
                              {leafCol.label}
                            </TableCell>
                          ))
                        ) : (
                          <TableCell
                            key={subCol.id}
                            className="Level3Header"
                            sx={{
                              minWidth: (subCol as Column).minWidth,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {subCol.label}
                          </TableCell>
                        )
                      )
                    : null
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {tableRows
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row, index) => (
                  <TableRow key={index} hover>
                    {leafColumns.map((col) => (
                      <StyledTableCell
                        key={col.id}
                        data-has-value={
                          row[col.id] !== undefined && row[col.id] !== '' ? 'true' : 'false'
                        }
                      >
                        {row[col.id] !== undefined && row[col.id] !== '' ? row[col.id] : null}
                      </StyledTableCell>
                    ))}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[10, 25, 50]}
          component="div"
          count={sampleRows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
      <Button
        variant="contained"
        startIcon={<Iconify icon="eva:download-outline" />}
        onClick={handleExportExcel}
        sx={{ mt: 2 }}
      >
        Export to Excel
      </Button>
    </DashboardContent>
  );
}
