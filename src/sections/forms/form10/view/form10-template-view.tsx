'use client';
import React from 'react';
import {
  Box,
  CardHeader,
  Checkbox,
  Typography,
  Grid,
  Paper,
  Divider,
  Button,
  List,
  ListItem,
  Stack,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  FormGroup,
  FormControlLabel,
  TextField,
} from '@mui/material';

import { Logo } from 'src/components/logo';

import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { IForm10 } from 'src/types/forms/form10';
import { useCategoryStore } from 'src/store/useCategories';
import SignatureSection from '../../extraction/signature-section';

function formatDate(dateString?: string) {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return dateString;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy}`;
}

function upperCaseFirst(str?: string) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function Form10TemplateView({ data }: { data: IForm10 }) {
  const { categories, fetchCategories } = useCategoryStore();

  React.useEffect(() => {
    if (categories.length === 0) fetchCategories();
  }, [categories, fetchCategories]);

  const category = categories.find((cat) => cat.id === data.categoryId);
  const subcategory = categories.find((cat) => cat.id === data.subcategoryId);

  const categoryName = data.categoryName || category?.name || '';
  const subcategoryName = data.subcategoryName || subcategory?.name || '';

  const downloadPDF = async () => {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');

    if (!page1 || !page2) {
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
      await renderPageToPDF(page2, false);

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
        FORM 10 - WORK INSPECTION REQUEST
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

  const checklistItems1: {
    key: keyof typeof data.formFields;
    label: string;
    request: keyof typeof data.formFields;
    inspection: keyof typeof data.formFields;
    status: keyof typeof data.formFields;
  }[] = [
    {
      key: 'checklist1',
      label: 'Base floor waterproofing Dry areas with 2 coats bitumen paint application inspection',
      request: 'checklist1request',
      inspection: 'checklist1inspection',
      status: 'checklist1status',
    },
    {
      key: 'checklist2',
      label:
        'Base floor waterproofing Wet areas with 2 coats 4mm membrane application inspection for pond test',
      request: 'checklist2request',
      inspection: 'checklist2inspection',
      status: 'checklist2status',
    },
    {
      key: 'checklist3',
      label: 'Drainage pipe inspection for gravity and flow test',
      request: 'checklist3request',
      inspection: 'checklist3inspection',
      status: 'checklist3status',
    },
    {
      key: 'checklist4',
      label: 'Ceiling closure / MEP 1st Fix inspection',
      request: 'checklist4request',
      inspection: 'checklist4inspection',
      status: 'checklist4status',
    },
    {
      key: 'checklist5',
      label: 'Sprinkler pipe pressure test inspection @ 12 bar',
      request: 'checklist5request',
      inspection: 'checklist5inspection',
      status: 'checklist5status',
    },
    {
      key: 'checklist6',
      label: 'Chilled water pipe pressure test inspection @ 14 bar',
      request: 'checklist6request',
      inspection: 'checklist6inspection',
      status: 'checklist6status',
    },
    {
      key: 'checklist7',
      label: 'Chemical flushing inspection with service provider',
      request: 'checklist7request',
      inspection: 'checklist7inspection',
      status: 'checklist7status',
    },
    {
      key: 'checklist8',
      label: 'Water pipe pressure test inspection @ 10 bar',
      request: 'checklist8request',
      inspection: 'checklist8inspection',
      status: 'checklist8status',
    },
    {
      key: 'checklist9',
      label: 'Chlorination treatment inspection with service provider',
      request: 'checklist9request',
      inspection: 'checklist9inspection',
      status: 'checklist9status',
    },
  ];

  const checklistItems2: {
    key: keyof typeof data.formFields;
    label: string;
    request: keyof typeof data.formFields;
    inspection: keyof typeof data.formFields;
    status: keyof typeof data.formFields;
  }[] = [
    {
      key: 'checklist11',
      label: 'DB- Cold/Megger test inspection',
      request: 'checklist11request',
      inspection: 'checklist11inspection',
      status: 'checklist11status',
    },
    {
      key: 'checklist12',
      label: 'DB- live test inspection with 3rd Party agency',
      request: 'checklist12request',
      inspection: 'checklist12inspection',
      status: 'checklist12status',
    },
    {
      key: 'checklist13',
      label: 'LPG Pressure Test inspection with CD consultant/agency',
      request: 'checklist13request',
      inspection: 'checklist13inspection',
      status: 'checklist13status',
    },
    {
      key: 'checklist14',
      label: 'Roof Inspection',
      request: 'checklist14request',
      inspection: 'checklist14inspection',
      status: 'checklist14status',
    },
    {
      key: 'checklist15',
      label: 'Grease Trap installation',
      request: 'checklist15request',
      inspection: 'checklist15inspection',
      status: 'checklist15status',
    },
    {
      key: 'checklist16',
      label: 'Others',
      request: 'checklist16request',
      inspection: 'checklist16inspection',
      status: 'checklist16status',
    },
  ];

  const renderSubmittalChecklist1 = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        INSPECTION CHECKLIST
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        We give 48 hours notice that the following will be available for inspection
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Stack spacing={2}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary', textAlign: 'justify' }}>
          Please note: Two(2) working days notice must be advised for any inspection request. A full
          set of CLEAN AND STAMPED APPROVED DRAWING must be available on site at all times
        </Typography>
        <Divider />
        <Table>
          <TableHead>
            <TableRow>
              <TableCell></TableCell>
              <TableCell>Inspection Item</TableCell>
              <TableCell>Requested Date</TableCell>
              <TableCell>Inspection Date</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {checklistItems1.map((item) => (
              <TableRow key={item.key}>
                <TableCell sx={{ verticalAlign: 'top', textAlign: 'center', width: 48 }}>
                  <Checkbox checked={Boolean(data.formFields[item.key])} disabled />
                </TableCell>
                <TableCell sx={{ verticalAlign: 'top' }}>
                  <Typography
                    variant="subtitle1"
                    color="text.secondary"
                    sx={{ wordBreak: 'break-word', whiteSpace: 'pre-line' }}
                  >
                    {item.label}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography>{formatDate(data.formFields[item.request] as string)}</Typography>
                </TableCell>
                <TableCell>
                  <Typography>{formatDate(data.formFields[item.inspection] as string)}</Typography>
                </TableCell>
                <TableCell>
                  <Typography>{upperCaseFirst(data.formFields[item.status] as string)}</Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Stack>
    </Box>
  );

  const renderSubmittalChecklist2 = (
    <Box sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell></TableCell>
              <TableCell>Inspection Item</TableCell>
              <TableCell>Requested Date</TableCell>
              <TableCell>Inspection Date</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {checklistItems2.map((item) => (
              <TableRow key={item.key}>
                <TableCell sx={{ verticalAlign: 'top', textAlign: 'center', width: 48 }}>
                  <Checkbox checked={Boolean(data.formFields[item.key])} disabled />
                </TableCell>
                <TableCell sx={{ verticalAlign: 'top' }}>
                  <Typography
                    variant="subtitle1"
                    color="text.secondary"
                    sx={{ wordBreak: 'break-word', whiteSpace: 'pre-line' }}
                  >
                    {item.label}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography>{formatDate(data.formFields[item.request] as string)}</Typography>
                </TableCell>
                <TableCell>
                  <Typography>{formatDate(data.formFields[item.inspection] as string)}</Typography>
                </TableCell>
                <TableCell>
                  <Typography>{upperCaseFirst(data.formFields[item.status] as string)}</Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Stack>
    </Box>
  );

  const renderSignature = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        SIGNATORIES
      </Typography>

      <Divider sx={{ my: 2 }} />

      <SignatureSection signatures={data.signatures || []} />
    </Box>
  );

  return (
    <>
      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page1">
        {/* Header */}
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />
          {renderHeader}

          {/* Main Form Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
            {/* Section 1: Tenancy Location */}
            {renderLease}
            {/* Section 2: Drawing Submittal Checklist */}
            {renderSubmittalChecklist1}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, width: '100%', mx: 'auto', p: 3 }} id="page2">
        <Paper sx={{ p: 4 }}>
          <Logo sx={{ width: 250, height: 50, mb: 7, mt: 3 }} disableLink />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 5 }}>
            {renderSubmittalChecklist2}
            {renderSignature}
          </Box>
        </Paper>
      </Box>

      <Button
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
      </Button>
    </>
  );
}
