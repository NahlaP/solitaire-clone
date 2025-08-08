import { toast } from 'sonner';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';

import { Form, Field } from 'src/components/hook-form';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm01, Form01Schema, type Form01SchemaType } from 'src/types/forms/form01';
import { Button, MenuItem, Typography } from '@mui/material';
import FormInformation from '../shared/FormInformation';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Signature from 'src/components/signature/signature';
import { IPostPtlf, PostPtlfSchema } from 'src/types/ptlf';
import awsAxios from 'src/utils/aws-axios';
import { IUnit, UNITAPI } from 'src/types/official/unit';
import { t } from 'i18next';
import { useCategoryStore } from 'src/store/useCategories';
import { useCompaniesStore } from 'src/store/useCompanies';
import { getFormInformation } from 'src/lib/api';
import { IFormKOMInvite } from 'src/types/forms/formKOM-invite';

type Props = {
  currentForm01?: IPostPtlf;
  unitId: string;
};

export default function Form01NewEditForm({ unitId, currentForm01 }: Props) {
  const router = useRouter();

  const loadingSave = useBoolean();

  const loadingSend = useBoolean();

  const { categories } = useCategoryStore();

  const { companies } = useCompaniesStore();

  const [newNotes, setNewNotes] = useState<Array<{ id: number; text: string }>>([]);

  const addNote = () => {
    const newId = newNotes.length > 0 ? Math.max(...newNotes.map((note) => note.id), 7) + 1 : 8;
    setNewNotes([...newNotes, { id: newId, text: '' }]);
  };

  const removeNote = (id: number) => {
    setNewNotes(newNotes.filter((note) => note.id !== id));
  };

  const updateNote = (id: number, text: string) => {
    setNewNotes(newNotes.map((note) => (note.id === id ? { ...note, text } : note)));
  };

  const defaultValues = useMemo<IPostPtlf | undefined>(
    () => (currentForm01 ? currentForm01 : undefined),
    [currentForm01]
  );

  const isApproved = defaultValues?.statusId === 2;

  const methods = useForm({
    resolver: zodResolver(PostPtlfSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  // check if kom invite has been sent
  useEffect(() => {
    if (currentForm01) {
      getFormInformation(unitId, 3).then((data) => {
        if (data) {
          const formKOMInvite = data as IFormKOMInvite;

          setValue('formFields.notifiedBy', formKOMInvite.createdByName || '');
          setValue('formFields.dateContacted', formKOMInvite.formFields.meetingTime || '');
        }
      });
    }
  }, []);

  const handleSaveAsDraft = handleSubmit(async (data) => {
    loadingSave.onTrue();

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      loadingSave.onFalse();
      router.push(paths.dashboard.invoice.root);
      console.info('DATA', JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
      loadingSave.onFalse();
    }
  });

  const values = watch();

  const formatDateForDisplay = (dateValue: any) => {
    if (!dateValue) return 'TBD';
    const date = new Date(dateValue);
    if (isNaN(date.getTime())) return 'TBD';
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const buildingOpeningDate = formatDateForDisplay(values?.formFields?.buildingOpeningDate);
  const handOverDate = formatDateForDisplay(values?.formFields?.handOverDate);

  const staticNotes = [
    {
      id: 1,
      text: 'The Lessee acknowledges, confirms and agrees that the Premises shall be in "shell and core".',
    },
    {
      id: 2,
      text: `The Lessee acknowledges, confirms and agrees that the proposed Building Opening Date of ${buildingOpeningDate} and the proposed Date of Handover of ${handOverDate} are tentative and non-binding and may be subject to variation(s). In such a case, the Lessor shall notify the Lessee of the likely variation and the revised Building Opening Date and the revised Date of Handover, respectively. The Lessor is entitled to give more than one notice of variation provided the total of such variations will not exceed three (3) months from the initially planned Building Opening Date and the initially planned Date of Handover, respectively. Any such variation(s) will not entail any liability on the part of the Lessor, however, in such an event, the Rent Commencement Date and the Lease Expiry Date will be revised accordingly.`,
    },
    {
      id: 3,
      text: 'The Lease Commencement Date shall be notified by the Lessor to the Lessee nine (9) months prior to planned Building Opening Date.',
    },
    {
      id: 4,
      text: 'The Lessee shall be solely responsible for any and all costs related to any modification or upgrade of the Premises, including any works carried out by the Lessor at the Premises at the request of the Lessee.',
    },
    {
      id: 5,
      text: 'All rates, fees, and other charges except for the Security Deposit are subject to Governmental Taxes in accordance to KSA laws.',
    },
    {
      id: 6,
      text: 'Any variations at the time of execution of the Lease Agreement shall be referred to specifically in Schedule 1 and in the event of any conflict or discrepancy between the body of this Agreement and Schedule 1, the provisions of Schedule 1 shall apply.',
    },
    {
      id: 7,
      text: "To take at the Lessee's expense all action and execute all documents, notices and instruments as may be necessary with Ejar registration or filing.",
    },
  ];

  const onSubmit = handleSubmit(async (data) => {
    try {
      toast.success(currentForm01 ? 'Edit Success!' : 'Create Success!');
    } catch (error) {
      console.log(error);
    }
  });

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

  const renderTenancy = (
    <Card>
      <CardHeader
        title="TENANCY LOCATION"
        subheader={<Box>Development and Unit Information</Box>}
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="tenantDetails.shop" label="Development" disabled={isApproved} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text disabled={isApproved} name="unitDetails.unitNumber" label="Unit Number" />
          <Field.Text disabled={isApproved} name="unitDetails.area" label="Unit Area(sqm)" />
          <Field.Text disabled={isApproved} name="unitDetails.floor" label="Unit Floor" />
          <Field.Text disabled={isApproved} name="unitDetails.zone" label="Unit Zone" />
          <Field.Select
            placeholder="Select Category"
            name="unitDetails.category"
            label="Unit Category"
            disabled={isApproved}
          >
            {['F&B', 'Line Shop', 'Anchor'].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Field.Select>
          <Field.Text disabled={isApproved} name="unitDetails.subCategory" label="Sub-Category" />
        </Box>

        <Field.Text
          disabled={isApproved}
          name="fields.areaComment"
          label="Area / Comment"
          multiline
          rows={4}
        />
      </Stack>
    </Card>
  );

  // const renderContactDetails = (
  //   <Card>
  //     <CardHeader
  //       title="TENANT CONTACT DETAILS"
  //       subheader="Leasing and Tenant Contact Details"
  //       sx={{ mb: 3 }}
  //     />
  //     <Divider />

  //     <Stack spacing={3} sx={{ p: 3 }}>
  //       <Field.Text disabled={isApproved} name="tenantDetails.retailerGroup" label="Parent Company/ Group" />

  //       <Box
  //         columnGap={2}
  //         rowGap={3}
  //         display="grid"
  //         gridTemplateColumns={{
  //           xs: 'repeat(1, 1fr)',
  //           md: 'repeat(2, 1fr)',
  //         }}
  //       >
  //         <Field.Text disabled={isApproved} name="tenantDetails.parentCompany" label="Proposed Tenant's Company Name" />
  //         <Field.Text disabled={isApproved} name="CompanyCode" label="Company Code" />
  //       </Box>

  //       <Field.Text disabled={isApproved} name="tenantDetails.shop" label="Proposed Shop / Trade Name" />
  //       <Field.Text disabled={isApproved} name="fields.permittedUse" label="Permitted Use" multiline rows={4} />

  //       <Box
  //         columnGap={2}
  //         rowGap={3}
  //         display="grid"
  //         gridTemplateColumns={{
  //           xs: 'repeat(1, 1fr)',
  //           md: 'repeat(2, 1fr)',
  //         }}
  //       >
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactName1" label="Leasing Contact Person" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactDesignation1" label="Designation" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactNumber1" label="Telephone / Mobile Number" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactEmail1" label="Email" />
  //       </Box>

  //       <Box
  //         columnGap={2}
  //         rowGap={3}
  //         display="grid"
  //         gridTemplateColumns={{
  //           xs: 'repeat(1, 1fr)',
  //           md: 'repeat(2, 1fr)',
  //         }}
  //       >
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactName2" label="Leasing Contact Person" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactDesignation2" label="Designation" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactNumber2" label="Telephone / Mobile Number" />
  //         <Field.Text disabled={isApproved} name="tenantDetails.leasingContactEmail2" label="Email" />
  //       </Box>

  //       <Field.Text disabled={isApproved} name="tenantDetails.officeAddress" label="Office Address" multiline rows={4} />
  //       <Field.Text disabled={isApproved} name="tenantDetails.contactComments" label="Comments" multiline rows={4} />
  //     </Stack>
  //   </Card>
  // );

  const renderContactDetails = (
    <Card>
      <CardHeader
        title="SECTION 2 - TENANT CONTACT DETAILS"
        subheader="Leasing and Tenant Contact Details"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Select
          name="parentCompanyId"
          label="2.1 Parent Company/ Group"
          placeholder="Select Parent Company"
          disabled={isApproved}
        >
          {companies
            .filter((item) => item.isParentCompany)
            .map((company) => (
              <MenuItem key={company.id} value={company.id}>
                {company.name}
              </MenuItem>
            ))}
          <MenuItem value="N/A">N/A</MenuItem>
        </Field.Select>

        <Field.Select
          name="companyId"
          label="2.2 Company"
          placeholder="Select Company"
          disabled={isApproved}
        >
          {companies.map((company) => (
            <MenuItem key={company.id} value={company.id}>
              {company.name}
            </MenuItem>
          ))}
        </Field.Select>

        <Field.Text
          name="formFields.permittedUse"
          label="2.4 Permitted Use"
          multiline
          rows={4}
          disabled={isApproved}
        />

        {/* Leassee Contact Details*/}
        <Field.Text
          name="formFields.contactPerson1Address"
          label="2.5 Leassee Address"
          disabled={isApproved}
        />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text
            name="formFields.contactPerson1"
            label="2.5 Leasing Contact Person"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.contactPersons1Designation"
            label="Designation"
            disabled={isApproved}
          />
          <Field.Text name="formFields.contactPersons1Email" label="Email" disabled={isApproved} />
          <Field.Text
            name="formFields.contactPersons1Number"
            label="Telephone / Mobile Number"
            disabled={isApproved}
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text
            name="formFields.contactPerson2"
            label="Leasing Contact Person"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.contactPersons2Designation"
            label="Designation"
            disabled={isApproved}
          />
          <Field.Text name="formFields.contactPersons2Email" label="Email" disabled={isApproved} />
          <Field.Text
            name="formFields.contactPersons2Number"
            label="Telephone / Mobile Number"
            disabled={isApproved}
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        {/* RDD Contact Details*/}
        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text
            name="formFields.contactPerson3"
            label="2.7 RDD Contact Person"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.contactPersons3Designation"
            label="Designation"
            disabled={isApproved}
          />
          <Field.Text name="formFields.contactPersons3Email" label="Email" disabled={isApproved} />
          <Field.Text
            name="formFields.contactPersons3Number"
            label="Telephone / Mobile Number"
            disabled={isApproved}
          />
        </Box>

        <Field.Text
          name="formFields.contactPerson2Address"
          label="2.8 Office Address"
          disabled={isApproved}
        />

        <Field.Text
          name="tenantDetails.contactComments"
          label="2.9 Comments"
          multiline
          rows={2}
          disabled={isApproved}
        />
      </Stack>
    </Card>
  );

  const renderKeyDates = (
    <Card>
      <CardHeader
        title="SECTION 3 - KEY DATES AS PER OFFER LETTER"
        subheader="Design, Handover and Fit Out Dates"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="formFields.Term" type="string" label="3.1 Term" disabled={isApproved} />
          <Field.Text
            name="formFields.fitOutPeriodDays"
            label="3.3 Fit Out Period (Days)"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled={isApproved}
          />
        </Box>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.DatePicker
            disabled={isApproved}
            name="formFields.commencementDate"
            label="3.2 Estimated Fit Out Commencement Date"
          />
          <Field.Text name="CommencementComment" label="Comment" disabled={isApproved} />

          <Field.DatePicker
            name="formFields.estimatedOpeningDate"
            label=" 3.4 Estimated Opening Date"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.estimatedOpeningComment"
            label="Comment"
            disabled={isApproved}
          />

          <Field.DatePicker
            name="formFields.leaseExpiryDate"
            label="3.5 Lease Expiry Date"
            disabled={isApproved}
          />
          <Field.Text name="formFields.leaseExpiryComment" label="Comment" disabled={isApproved} />

          <Field.DatePicker
            name="formFields.buildingOpeningDate"
            label="3.6 Building Opening Date"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.buildingOpeningComment"
            label="Comment"
            disabled={isApproved}
          />

          <Field.DatePicker
            name="formFields.handOverDate"
            label="3.7 Date of Handover"
            disabled={isApproved}
          />
          <Field.Text name="formFields.handoverComment" label="Comment" disabled={isApproved} />

          <Field.DatePicker
            name="formFields.conceptDesignDate"
            label="3.8 Concept Design Submission"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.conceptDesignComment"
            label="Comment"
            disabled={isApproved}
          />

          <Field.DatePicker
            name="formFields.detailedDesignDate"
            label="3.9 Detailed Design Submission"
            disabled={isApproved}
          />
          <Field.Text
            name="formFields.detailedDesignComment"
            label="Comment"
            disabled={isApproved}
          />
        </Box>
        {/* <Field.DatePicker name="estimatedTradeDate" label="Estimated Trade Date" /> */}
      </Stack>
    </Card>
  );

  const renderNotes = (
    <Card>
      <CardHeader
        title="SECTION 4 - NOTES"
        subheader="Lessee Terms and Conditions"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <TableContainer>
          <Table sx={{ minWidth: 650 }}>
            <TableBody>
              {staticNotes.map((note) => (
                <TableRow key={note.id}>
                  <TableCell
                    sx={{
                      width: '10%',
                      fontWeight: 'bold',
                    }}
                  >
                    {note.id}
                  </TableCell>
                  <TableCell>{note.text}</TableCell>
                </TableRow>
              ))}

              {newNotes.map((note) => (
                <TableRow key={note.id}>
                  <TableCell
                    sx={{
                      width: '10%',
                      fontWeight: 'bold',
                    }}
                  >
                    {note.id}
                  </TableCell>
                  <TableCell>
                    <Field.Text
                      name={`notes.${note.id}`}
                      value={note.text}
                      onChange={(e) => updateNote(note.id, e.target.value)}
                      multiline
                      rows={2}
                      disabled={isApproved}
                      sx={{
                        '& .MuiInputBase-root': {
                          border: 'none',
                          backgroundColor: 'transparent',
                          '&:hover': { backgroundColor: 'transparent' },
                          '&.Mui-focused': { backgroundColor: 'transparent' },
                        },
                        '& .MuiInputBase-input': {
                          padding: 0,
                          fontSize: 'inherit',
                          fontFamily: 'inherit',
                        },
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Add/Remove buttons */}
        {!isApproved && (
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={addNote} sx={{ minWidth: 120 }}>
              Add Note
            </Button>
            {newNotes.length > 0 && (
              <Button
                variant="outlined"
                color="error"
                onClick={() => removeNote(newNotes[newNotes.length - 1].id)}
                sx={{ minWidth: 120 }}
              >
                Remove Last
              </Button>
            )}
          </Box>
        )}
      </Stack>
    </Card>
  );

  const renderNotificationToReleaseUnitDrawings = (
    <Card>
      <CardHeader
        title="SECTION 5 - NOTIFICATION TO RELEASE UNIT DRAWINGS"
        subheader="Leasing Admin, Approved Leasing"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          name="formFields.leasingAdminName"
          label="5.1 Leasing Admin"
          disabled={isApproved}
        />
        <Field.DatePicker name="formFields.dateIssued" label="Date Issued" disabled={isApproved} />
        <Field.Text
          name="formFields.approvedLeasingName"
          label="Approved - Leasing"
          disabled={isApproved}
        />
      </Stack>
    </Card>
  );

  const renderNotifyKickOff = (
    <Card>
      <CardHeader
        title="SECTION 6 - NOTIFICATION TO PROCEED WITH KICK OFF"
        subheader="Tenant Coordination Team"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text
          name="formFields.notifiedBy"
          label="6.1 Notified By"
          disabled={isApproved}
          key={Math.random().toString()}
        />
        <Field.DatePicker
          name="formFields.dateContacted"
          label="Date Contacted"
          disabled={isApproved}
        />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        {/* <Signature /> */}

        {!isApproved && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="outlined"
            loading={loadingSave.value && isSubmitting}
            onClick={handleSaveAsDraft}
            disabled={isApproved}
          >
            Save as draft
          </LoadingButton>
        )}
        {!isApproved && (
          <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
            disabled={isApproved}
          >
            {!currentForm01 ? 'Submit' : 'Save changes'}
          </LoadingButton>
        )}
        {isApproved && (
          <LoadingButton
            size="large"
            variant="contained"
            onClick={() => router.push(`/forms/form01/${unitId}/edit/extract`)}
          >
            Extract
          </LoadingButton>
        )}
      </Stack>
    </Box>
  );

  return (
    <div id="form01">
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          {/* {renderTenancy} */}
          <FormInformation
            nonPtlf
            isApproved={isApproved}
            description="PROPOSAL TO LEASE FORM"
            categoryList={categories}
            showSectionNumber
            showFloorZoneSectionNumber
            showUnitNumberSectionNumber
            showUnitCategorySectionNumber
            showAreaCommentSectionNumber
          />
          {renderContactDetails}
          {renderKeyDates}
          {renderNotes}
          {renderNotificationToReleaseUnitDrawings}
          {renderNotifyKickOff}
          {renderActions}
        </Stack>
      </Form>
    </div>
  );
}
