"use client";
import React from 'react';
import { Box, Typography, Grid, Paper, Divider, Button } from '@mui/material';

import { Logo } from 'src/components/logo';

import form01 from 'src/_mock/_units/GF-09/FORM01.json';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export function Form01TemplateView() {
  const formData = {
    development: form01.tenantDetails.shop,
    area: form01.unitDetails.area,
    unitNumber: form01.unitDetails.unitNumber,
    floor: form01.unitDetails.floor,
    zone: form01.unitDetails.zone,
    category: form01.unitDetails.category,
    subCategory: form01.unitDetails.subCategory,
    areaComment: form01.fields.areaComment,
    parentCompany: form01.tenantDetails.parentCompany,
    retailerGroup: form01.tenantDetails.retailerGroup,
    companyCode: '',
    shopName: form01.tenantDetails.shop,
    permittedUse: form01.fields.permittedUse,
    leasingContactName1: form01.tenantDetails.leasingContactName1,
    leasingContactDesignation1: form01.tenantDetails.leasingContactDesignation1,
    leasingContactNumber1: form01.tenantDetails.leasingContactNumber1,
    leasingContactEmail1: form01.tenantDetails.leasingContactEmail1,
    leasingContactName2: form01.tenantDetails.leasingContactName2,
    leasingContactDesignation2: form01.tenantDetails.leasingContactDesignation2,
    leasingContactNumber2: form01.tenantDetails.leasingContactNumber2,
    leasingContactEmail2: form01.tenantDetails.leasingContactEmail2,
    officeAddress: form01.tenantDetails.officeAddress,
    tenantContactsComments: '',
    term: '',
    fitOutPeriod: 0,
    commencementDate: form01.fields.commencementDate,
    commencementComment: form01.fields.commencementComment,
    estimatedOpeningDate: form01.fields.estimatedOpeningDate,
    estimatedOpeningComment: form01.fields.estimatedOpeningComment,
    leaseExpiryDate: form01.fields.leaseExpiryDate,
    leaseExpiryComment: form01.fields.leaseExpiryComment,
    buildingOpeningDate: form01.fields.buildingOpeningDate,
    buildingOpeningComment: form01.fields.buildingOpeningComment,
    handOverDate: form01.fields.handOverDate,
    handoverComment: form01.fields.handoverComment,
    conceptDesignDate: form01.fields.conceptDesignDate,
    conceptDesignComment: form01.fields.conceptDesignComment,
    detailedDesignDate: form01.fields.detailedDesignDate,
    detailedDesignComment: form01.fields.detailedDesignComment,
    notes: '',
    leasingAdminName: form01.fields.leasingAdminName,
    approvedLeasingName: form01.fields.approvedLeasingName,
    dateIssued: form01.fields.dateIssued,
    notifiedBy: '',
    dateContacted: '',
  };

  const downloadPDF = async () => {
    const element = document.getElementById('form01');
    if (!element) {
      toast.error('Unable to find the content to generate the PDF.');
      return;
    }
  
    try {
      const canvas = await html2canvas(element, { scale: 2 }); // Increase scale for better quality
      const imgData = canvas.toDataURL('image/png');
  
      const pdf = new jsPDF('p', 'mm', 'a4'); // A4 size in portrait mode
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
  
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
  
      // Calculate the height of the image in PDF units
      const imgHeightInPDF = (imgHeight * pdfWidth) / imgWidth;
  
      let y = 0; // Vertical offset for each page
  
      while (y < imgHeightInPDF) {
        pdf.addImage(
          imgData,
          'PNG',
          0,
          -y, // Offset the image to simulate scrolling
          pdfWidth,
          imgHeightInPDF
        );
  
        y += pdfHeight; // Move to the next page
        if (y < imgHeightInPDF) {
          pdf.addPage(); // Add a new page if content overflows
        }
      }
  
      pdf.save('download.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate the PDF.');
    }
  };

  return (
    <>
    <Box p={4}  id="form01">
      <Paper variant="outlined" sx={{ mt: 3, p: 3 }}>
        <Logo sx={{ width: 350, height: 60, mb: 5 }} />
        <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
          FORM 01 - PROPOSAL TO LEASE FORM
        </Typography>

        <Divider sx={{ mb: 5 }} />

        <Typography variant="h6" fontWeight="bold">
          TENANCY LOCATION
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Development and Unit Information
        </Typography>

        <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

        <Grid item xs={12} sm={6} sx={{ mb: 2 }}>
          <Typography fontWeight="bold">Development</Typography>
          <Typography>{formData.development}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Area (sqm)</Typography>
            <Typography>{formData.area}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Number</Typography>
            <Typography>{formData.unitNumber}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Floor</Typography>
            <Typography>{formData.floor}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Zone</Typography>
            <Typography>{formData.zone}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Unit Category</Typography>
            <Typography>{formData.category}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Sub-Category</Typography>
            <Typography>{formData.subCategory}</Typography>
          </Grid>
        </Grid>

        <Grid item xs={12} sx={{ mt: 2 }}>
          <Typography fontWeight="bold">Area / Comment</Typography>
          <Typography>{formData.areaComment}</Typography>
        </Grid>

        <Divider sx={{ mt: 2, mb: 5 }} />

        <Typography variant="h6" fontWeight="bold">
          TENANT CONTACT DETAILS
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Leasing and Tenant Contact Details
        </Typography>

        <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

        <Grid item xs={12} sm={6} sx={{ mb: 2 }}>
          <Typography fontWeight="bold">Parent Company/ Group</Typography>
          <Typography>{formData.parentCompany}</Typography>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Proposed Tenant's Company Name</Typography>
            <Typography>{formData.retailerGroup}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Company Code</Typography>
            <Typography>{formData.companyCode}</Typography>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Proposed Shop/ Trade Name
          </Typography>
          <Typography>{formData.shopName}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Permitted Use
          </Typography>
          <Typography>{formData.permittedUse}</Typography>
        </Grid>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Leasing Contact Person</Typography>
            <Typography>{formData.leasingContactName1}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography>{formData.leasingContactDesignation1}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Telephone/ Mobile Number</Typography>
            <Typography>{formData.leasingContactNumber1}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography>{formData.leasingContactEmail1}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Leasing Contact Person</Typography>
            <Typography>{formData.leasingContactName2}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Designation</Typography>
            <Typography>{formData.leasingContactDesignation2}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Telephone/ Mobile Number</Typography>
            <Typography>{formData.leasingContactNumber2}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Email</Typography>
            <Typography>{formData.leasingContactEmail2}</Typography>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Office Address
          </Typography>
          <Typography>{formData.officeAddress}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography fontWeight="bold" sx={{ mt: 2 }}>
            Comments
          </Typography>
          <Typography>{formData.tenantContactsComments}</Typography>
        </Grid>

        <Divider sx={{ mt: 2, mb: 5 }} />

        <Typography variant="h6" fontWeight="bold">
          KEY DATES AS PER OFFER LETTER
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Design, Handover and Fit Out Dates
        </Typography>

        <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Term</Typography>
            <Typography>{formData.term}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Fit Out Period (Days)</Typography>
            <Typography>{formData.fitOutPeriod}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Estimated Fit Out Commencement Date</Typography>
            <Typography>{formData.commencementDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.commencementComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Estimated Opening Date</Typography>
            <Typography>{formData.estimatedOpeningDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.estimatedOpeningComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Lease Expiry Date</Typography>
            <Typography>{formData.leaseExpiryDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.leaseExpiryComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Building Opening Date</Typography>
            <Typography>{formData.buildingOpeningDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.buildingOpeningComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date of Handover</Typography>
            <Typography>{formData.handOverDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.handoverComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Concept Design Submission</Typography>
            <Typography>{formData.conceptDesignDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.conceptDesignComment}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Detailed Design Submission</Typography>
            <Typography>{formData.detailedDesignDate}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Comment</Typography>
            <Typography>{formData.detailedDesignComment}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ mt: 2, mb: 5 }} />

        <Typography variant="h6" fontWeight="bold">
          NOTES
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Lessee Terms and Conditions
        </Typography>

        <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Notes</Typography>
            <Typography>{formData.notes}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ mt: 2, mb: 5 }} />

        <Typography variant="h6" fontWeight="bold">
          NOTIFICATION TO RELEASE UNIT DRAWINGS
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Leasing Admin, Approved Leasing
        </Typography>

        <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Leasing Admin
            </Typography>
            <Typography>{formData.leasingAdminName}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Approved-Leasing
            </Typography>
            <Typography>{formData.approvedLeasingName}</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography fontWeight="bold">Date Issued</Typography>
            <Typography>{formData.dateIssued}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ mt: 2, mb: 5 }} />

        <Typography variant="h6" fontWeight="bold">
          NOTIFICATION TO PROCEED WITH KICK OFF
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Tenant Coordination Team
        </Typography>

        <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold" sx={{ mb: 10 }}>
              Notified by
            </Typography>
            <Typography>{formData.notifiedBy}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography fontWeight="bold">Date Contacted</Typography>
            <Typography>{formData.dateContacted}</Typography>
          </Grid>
        </Grid>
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
