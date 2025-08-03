'use client';
import React, { useEffect, useState } from 'react';
import {
  Box,
  CardHeader,
  Typography,
  Grid,
  Paper,
  Divider,
  Button,
  Stack,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Select,
  MenuItem,
} from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { IForm03 } from 'src/types/forms/form03';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

import awsAxios from 'src/utils/aws-axios';
import { FORMFLOW } from 'src/types/forms/form-names';
import { IPostPtlf } from 'src/types/ptlf';
import { Scrollbar } from 'src/components/scrollbar/scrollbar';
import { TableHeadDashboard } from 'src/components/table/table-head-dashboard';
import HistoricalRow from 'src/sections/dashboard/historical-data/historical-row';
import { type IHeaderLabel } from 'src/types/common';
import { fDate } from 'src/utils/format-time';
import { STATUSNAMES } from 'src/types/forms/form-names';
import { setBaseData } from 'src/lib/api';
import { Dashboard } from '@mui/icons-material';
import { DashboardContent } from 'src/layouts/dashboard';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs/custom-breadcrumbs';
import { paths } from 'src/routes/paths';
import Chip from 'src/components/custom-chip/Chips';
import useIsMobile from 'src/hooks/use-mobile';

const formRows = [
  { number: 1, title: 'Received Proposal to Lease Form (PTLF)', formNumber: 1 },
  { number: 2, title: 'Form 03 - Fit-Out Milestone', formNumber: 2 },
  { number: 3, title: 'Kick-Off Meeting', formNumber: 3 },
  {
    number: 4,
    title: 'Form 02A - Tenant Assigned Representative (TAR) Appointment',
    formNumber: 4,
  },
  { number: 5, title: 'Minutes of Kick-Off Meeting', formNumber: 5 },
  { number: 6, title: 'Form 02B - TAR-Designer Appointment Approval', formNumber: 6 },
  { number: 7, title: 'Form 04 - Concept Design Submission List', formNumber: 7 },
  { number: 8, title: 'Form 07 - Tenant Variation Request', formNumber: 8 },
  { number: 9, title: 'Form 05 - ARCH Detail Design', formNumber: 9 },
  { number: 10, title: 'Form 06 - MEP Detail Design', formNumber: 10 },
  { number: 11, title: 'Material Sample', formNumber: 11 },
  { number: 12, title: 'Form 02C - TAR-Contractor Appointment Approval', formNumber: 12 },
  { number: 13, title: 'Hoarding Graphics', formNumber: 13 },
  { number: 14, title: 'Civiil Defense Drawing', formNumber: 14 },
  { number: 15, title: 'Form 09 - Pre-Mobilization Requirements', formNumber: 15 },
  { number: 16, title: 'Form 08 - Joint Inspection for Site Handover', formNumber: 16 },
  { number: 17, title: 'Form 09A - NOC for Tenant Mobilization', formNumber: 17 },
  { number: 18, title: 'Hoardings Installation', formNumber: 18 },
  { number: 19, title: 'Form 10 - Work Inspection', formNumber: 19 },
  { number: 20, title: 'Civil Defense NOC', formNumber: 20 },
  { number: 21, title: 'Form 11 - Ceiling Closure Inspection Report', formNumber: 21 },
  { number: 22, title: 'Form 12 - Service Connection Request', formNumber: 22 },
  { number: 23, title: 'Form 14 - MEP Inspection Report', formNumber: 23 },
  { number: 24, title: 'Form 15 - ARCH Inspection Report', formNumber: 24 },
  { number: 25, title: 'Authority Completion Certificates', formNumber: 25 },
  { number: 26, title: 'Form 16 - ARCH Final Snag List', formNumber: 26 },
  { number: 27, title: 'Form 17 - MEP Final Snag List', formNumber: 27 },
  { number: 28, title: 'Form 18 - Close-out Documents', formNumber: 28 },
  { number: 29, title: 'Tenant Merchandise', formNumber: 29 },
  { number: 30, title: 'Form 19 - Permission to Trade', formNumber: 30 },
  { number: 31, title: 'Hoarding Removal', formNumber: 31 },
  { number: 32, title: 'Form 13 - Default Notice', formNumber: 32 },
];

const historicalDataHeaders: IHeaderLabel[] = [
  { id: 'id', label: '#' },
  { id: 'description', label: 'Description' },
  { id: 'status', label: 'Status' },
  { id: 'submitter', label: 'Initiated by' },
  { id: 'date', label: 'Submission Date' },
  { id: 'reviewer', label: 'Reviewed/Approved by' },
  { id: 'reviewDate', label: 'Review/Approval Date' },
];

type Props = {
  data: IPostPtlf;
  unitId: string;
};

type versionData = {
  version: number;
  status: number;
  link: string;
  date: string;
  submitter?: string;
  reviewer?: string;
  reviewDate?: string;
};

export function HistoricalDataView({ data, unitId }: Props) {
  const { categories, fetchCategories } = useCategoryStore();
  const isMobile = useIsMobile();

  React.useEffect(() => {
    if (categories.length === 0) fetchCategories();
  }, [categories, fetchCategories]);

  const category = categories.find((cat) => cat.id === data.categoryId);
  const subcategory = categories.find((cat) => cat.id === data.subcategoryId);

  const categoryName = data.categoryName || category?.name || '';
  const subcategoryName = data.subcategoryName || subcategory?.name || '';

  const [selectedVersions, setSelectedVersions] = React.useState<{
    [formNumber: number]: number | '';
  }>({});

  const [baseStatuses, setBaseStatuses] = React.useState<{ [formNumber: number]: number | null }>(
    {}
  );
  React.useEffect(() => {
    let isMounted = true;
    const fetchAllBaseStatuses = async () => {
      const statuses: { [formNumber: number]: number | null } = {};
      await Promise.all(
        AUTO_APPROVED_FORMS.map(async (formNumber) => {
          try {
            const base = await setBaseData(unitId, formNumber);
            statuses[formNumber] = base.statusId ?? null;
          } catch {
            statuses[formNumber] = null;
          }
        })
      );
      if (isMounted) setBaseStatuses(statuses);
    };
    if (unitId) fetchAllBaseStatuses();
    return () => {
      isMounted = false;
    };
  }, [unitId]);

  const [allVersions, setAllVersions] = React.useState<{ [formNumber: number]: versionData[] }>({});
  React.useEffect(() => {
    let isMounted = true;
    const fetchAllVersions = async () => {
      const results: { [formNumber: number]: versionData[] } = {};
      await Promise.all(
        formRows.map(async ({ formNumber }) => {
          try {
            const { data } = await awsAxios.get(`/forms/unit/${unitId}/form/${formNumber}/details`);
            if (data && Array.isArray(data)) {
              const maxVersion = Math.max(...data.map((item: any) => item.version || 0));
              results[formNumber] = data.map((item: any) => ({
                version: item.version || 0,
                status: item.statusId || 0,
                link:
                  (item.version || 0) === maxVersion
                    ? FORMFLOW[formNumber.toString()].link(unitId, true)
                    : FORMFLOW[formNumber.toString()].link(unitId, true) +
                      `?version=${item.version}`,
                date:
                  item.createdAt ||
                  item.dateCreated ||
                  (item.metaData && item.metaData.dateCreated) ||
                  '',
                submitter: item.createdByName || '-',
                reviewer: item.updatedByName || '-',
                reviewDate: item.updatedAt || '-',
              }));
            } else {
              results[formNumber] = [];
            }
          } catch {
            results[formNumber] = [];
          }
        })
      );
      if (isMounted) setAllVersions(results);
    };
    if (unitId) fetchAllVersions();
    return () => {
      isMounted = false;
    };
  }, [unitId]);

  const downloadPDF = async () => {
    const page1 = document.getElementById('page1');
    // const page2 = document.getElementById('page2');

    if (!page1) {
      toast.error('Unable to find one or more sections to generate the PDF.');
      return;
    }

    try {
      const pdf = new jsPDF('p', 'mm', 'a4');

      const renderPageToPDF = async (element: HTMLElement, isFirstPage: boolean) => {
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgProps = {
          width: canvas.width,
          height: canvas.height,
        };
        const imgHeightInPDF = (imgProps.height * pdfWidth) / imgProps.width;

        if (!isFirstPage) pdf.addPage();

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeightInPDF);
      };

      await renderPageToPDF(page1, true);
      // await renderPageToPDF(page2, false);

      pdf.save('download.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate the PDF.');
    }
  };

  const renderHeader = (
    <Box sx={{ mb: 4, textAlign: 'center' }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        CHRONOLOGY REPORT
      </Typography>
    </Box>
  );

  const renderLease = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        TENANCY LOCATION
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Development and Unit Information
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Shop Name
          </Typography>
          <Typography>{data.shopName}</Typography>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Unit Number
          </Typography>
          <Typography>{data.unitNumber}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Unit Floor
          </Typography>
          <Typography>{data.floor}</Typography>
        </Grid>
        {/* <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Unit Zone
          </Typography>
          <Typography>{data.zone}</Typography>
        </Grid> */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Unit Category
          </Typography>
          <Typography>{data.categoryName}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Sub-Category
          </Typography>
          <Typography>{data.subcategoryName}</Typography>
        </Grid>
      </Grid>
    </Box>
  );

  const AUTO_APPROVED_FORMS = [18, 29, 31];

  const renderHistoricalData = (
    <Scrollbar>
      <Table>
        <TableHeadDashboard headLabel={historicalDataHeaders} />
        <TableBody>
          {formRows.map(({ number, title, formNumber }) => {
            const versions = allVersions[formNumber] || [];
            if (!versions.length) {
              if (AUTO_APPROVED_FORMS.includes(formNumber)) {
                const baseStatus = baseStatuses[formNumber];
                if (baseStatus === 2) {
                  return (
                    <TableRow key={formNumber}>
                      <TableCell>{number}</TableCell>
                      <TableCell>{title}</TableCell>
                      <TableCell>{STATUSNAMES['2']}</TableCell>
                      <TableCell>-</TableCell>
                      <TableCell></TableCell>
                      <TableCell>-</TableCell> {/* Reviewer */}
                      <TableCell>-</TableCell> {/* Review Date */}
                    </TableRow>
                  );
                } else if (baseStatus !== undefined) {
                  return (
                    <TableRow key={formNumber}>
                      <TableCell>{number}</TableCell>
                      <TableCell>{title}</TableCell>
                      <TableCell colSpan={2} style={{ color: '#aaa' }}>
                        Not started
                      </TableCell>
                      <TableCell></TableCell>
                      <TableCell></TableCell>
                      <TableCell></TableCell>
                    </TableRow>
                  );
                }

                return null;
              }

              return (
                <TableRow key={formNumber}>
                  <TableCell>{number}</TableCell>
                  <TableCell>{title}</TableCell>
                  <TableCell colSpan={2} style={{ color: '#aaa' }}>
                    Not started
                  </TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              );
            }

            const sortedVersions = [...versions].sort((a, b) => a.version - b.version);
            return sortedVersions.map((v, idx) => (
              <TableRow key={`${formNumber}-${v.version}`}>
                <TableCell>{number}</TableCell>
                <TableCell>{title}</TableCell>
                <TableCell>
                  {STATUSNAMES[v.status?.toString() as keyof typeof STATUSNAMES] ||
                    v.status ||
                    v.version}
                </TableCell>
                <TableCell>{v.submitter || '-'}</TableCell>
                <TableCell>{v.date ? fDate(v.date) : ''}</TableCell>
                <TableCell>{v.reviewer || '-'}</TableCell>
                <TableCell>
                  {v.reviewDate && v.reviewDate !== '-' ? fDate(v.reviewDate) : '-'}
                </TableCell>
              </TableRow>
            ));
          })}
        </TableBody>
      </Table>
    </Scrollbar>
  );

  return (
    <>
      <DashboardContent>
        <div
          style={{
            position: 'sticky',
            top: '64px',
            zIndex: 1,
            backgroundColor: '#F5F3E9',
            backdropFilter: 'blur(2px)',
          }}
        >
          <CustomBreadcrumbs
            heading={isMobile ? 'CHRONOLOGY REPORT' : 'CHRONOLOGY REPORT'}
            links={[
              { name: 'Dashboard', href: paths.dashboard.root },
              { name: 'Chronology Report' },
            ]}
            sx={{ mb: { xs: 0, md: 2 } }}
          />
        </div>
        <div>
          <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page1">
            {/* Header */}
            <Paper sx={{ p: 4 }}>
              <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />
              {renderHeader}

              {/* Main Form Content */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
                {/* Section 1: Tenancy Location */}
                {renderLease}
                {/* Section 2 */}
                {renderHistoricalData}
                {/* <SignatureSection signatures={data.signatures || []} /> */}
              </Box>
            </Paper>
          </Box>

          {/* <Button
        variant="contained"
        size="large"
        color="primary"
        fullWidth={false}
        sx={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          zIndex: 1000,
        }}
        onClick={downloadPDF}
      >
        Download PDF
      </Button> */}
        </div>
      </DashboardContent>
    </>
  );
}
