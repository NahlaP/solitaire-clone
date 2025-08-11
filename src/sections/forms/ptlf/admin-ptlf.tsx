'use client';

import { toast } from 'sonner';
import React, { useEffect, useMemo, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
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
import IconButton from '@mui/material/IconButton';
import { Autocomplete, TextField } from '@mui/material';

import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';

import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm01, Form01Schema, type Form01SchemaType } from 'src/types/forms/form01';
import { Button, MenuItem, Typography } from '@mui/material';
import FormInformation from '../shared/FormInformation';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { DashboardContent } from 'src/layouts/dashboard';
import { Unit } from 'src/sections/unit-main/view/unit-list';
import awsAxios from 'src/utils/aws-axios';
import { IUnit, IUnitList, UNITAPI } from 'src/types/official/unit';
import { Category } from 'src/sections/category/view/category-list';
import { ICategoryListItem } from 'src/types/official/category';
import { Company } from 'src/sections/company/view';
import { ICompanyList } from 'src/types/official/company';
import { User } from 'src/sections/user-main/view/user-list';
import { IUserList } from 'src/types/official/user';
import { IPostPtlf, POSTPTLFAPI, PostPtlfSchema } from 'src/types/ptlf';
import { useAuthContext } from 'src/auth/hooks';
import { useUserStore } from 'src/store/useUserStore';
import { getUserDetails } from 'src/sections/unit-main/view/unit-functions';
import { useCompaniesStore } from 'src/store/useCompanies';

const AutocompleteField = ({
  name,
  label,
  options,
  getOptionLabel,
  disabled,
  sx,
}: {
  name: string;
  label: string;
  options: any[];
  getOptionLabel: (option: any) => string;
  disabled?: boolean;
  sx?: any;
}) => (
  <Controller
    name={name}
    render={({ field, fieldState }) => (
      <Autocomplete
        options={options}
        getOptionLabel={getOptionLabel}
        value={options.find((option) => option.id === field.value) || null}
        onChange={(_, newValue) => field.onChange(newValue ? newValue.id : '')}
        disabled={disabled}
        sx={sx}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        renderInput={(params) => (
          <TextField
            {...params}
            label={label}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            fullWidth
          />
        )}
      />
    )}
  />
);

export default function AdminPtlf() {
  const router = useRouter();

  const loadingSave = useBoolean();

  const loadingSend = useBoolean();

  const showSecondaryContact = useBoolean();

  const { user } = useAuthContext();

  const [units, setUnits] = useState<Unit[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const { companies } = useCompaniesStore();
  const [users, setUsers] = useState<User[]>([]);
  const { user: userList } = useUserStore();

  // Fetch unit list
  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const { data } = await awsAxios.get(UNITAPI);

        const response = data as IUnitList[];

        if (Array.isArray(response) && response.length > 0) {
          setUnits(() =>
            response.map((item) => ({
              id: item.PK,
              unitNumber: item.unitNumber,
              floor: item.floor,
              zone: item.zone,
              area: item.area, // Placeholder, replace with actual area if available
            }))
          );
        }
      } catch (err) {
        toast.error('Error fetching units');
      }
    };

    fetchUnits();
  }, []);

  // Fetch category list
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await awsAxios.get('/categories');
        const response = data as ICategoryListItem[];
        if (Array.isArray(response) && response.length > 0) {
          setCategories(() =>
            response.map((item) => ({
              id: item.PK,
              name: item.GSI1SK.split('#')[1],
              isParent: item.GSI1SK.split('#')[2] === 'ROOT',
              parentId: item.GSI1SK.split('#')[3],
            }))
          );
        }
      } catch (err) {
        toast.error('Error fetching categories');
      }
    };
    fetchCategories();
  }, []);

  const methods = useForm({
    resolver: zodResolver(PostPtlfSchema),
  });

  const {
    reset,
    watch,
    handleSubmit,
    getValues,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    reset((prev) => ({
      ...prev,
      formId: 1,
      createdBy: user?.PK || '',
      statusId: 1,
    }));
  }, []);

  const handleSaveAsDraft = handleSubmit(async (data) => {
    loadingSave.onTrue();
    console.log(data);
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

  useEffect(() => {
    if (values.unitId) {
      const selectedUnit = units.find((unit) => unit.id === values.unitId);
      if (selectedUnit) {
        const fetchData = async () => {
          try {
            const { data } = await awsAxios.get(
              `${UNITAPI}/${encodeURIComponent(selectedUnit.id)}`
            );
            console.log('unit data', data);
            const response = data[0] as IUnit;

            if (response) {
              reset((prevValues) => ({
                ...prevValues,
                unitNumber: response.unitNumber,
                floor: response.floor,
                zone: response.zone,
                designerId: response.designerId,
                designerFirstName: response.designerFirstName,
                designerLastName: response.designerLastName,
                designerInitials: response.designerInitials,
                designerEmail: response.designerEmail,
                deliveryId: response.deliveryId,
                deliveryFirstName: response.deliveryFirstName,
                deliveryLastName: response.deliveryLastName,
                deliveryInitials: response.deliveryInitials,
                deliveryEmail: response.deliveryEmail,
                unitDetails: {
                  ...prevValues.unitDetails,
                  unitNumber: response.unitNumber,
                  area: response.area,
                  floor: response.floor,
                  zone: response.zone,
                },
              }));
            }
          } catch (error) {
            console.error('Error fetching unit details:', error);
          }
        };

        fetchData();
      }
    }
  }, [values?.unitId]);

  useEffect(() => {
    const categoryId = values?.categoryId;

    if (categoryId) {
      const selectedCategory = categories.find((category) => category.id === categoryId);

      if (selectedCategory) {
        reset((prevValues) => ({
          ...prevValues,
          categoryName: selectedCategory.name,
        }));
      }
    }
  }, [values?.categoryId]);

  // set subcategory name
  useEffect(() => {
    const subcategoryId = values?.subcategoryId;

    if (subcategoryId) {
      const selectedSubcategory = categories.find((category) => category.id === subcategoryId);

      if (selectedSubcategory) {
        reset((prevValues) => ({
          ...prevValues,
          subcategoryName: selectedSubcategory.name,
        }));
      }
    }
  }, [values?.subcategoryId]);

  // set company name
  useEffect(() => {
    const companyId = values?.companyId;

    if (companyId) {
      const selectedCompany = companies.find((company) => company.id === companyId);

      if (selectedCompany) {
        reset((prevValues) => ({
          ...prevValues,
          companyName: selectedCompany.name,
        }));
      }
    }
  }, [values?.companyId]);

  // set parent company name
  useEffect(() => {
    const parentCompanyId = values?.parentCompanyId;

    if (parentCompanyId) {
      const selectedParentCompany = companies.find((company) => company.id === parentCompanyId);

      if (selectedParentCompany) {
        reset((prevValues) => ({
          ...prevValues,
          parentCompanyName: selectedParentCompany.name,
        }));
      }
    }
  }, [values?.parentCompanyId]);

  const onSubmit = handleSubmit(
    async (form) => {
      console.log('FORM SUBMIT VALUES:', form);
      const findCar = userList.find((user) => user.role === 'CAR');

      if (!findCar) {
        toast.error('No CAR found');
        return;
      }

      try {
        const fetchCar = await getUserDetails(findCar.id);

        const { data } = await awsAxios.post(POSTPTLFAPI, {
          ...form,
          customFields: {},
          carId: findCar.id,
          carFirstName: findCar.firstName,
          carLastName: findCar.lastName,
          carInitials: `${findCar.firstName.charAt(0)}${findCar.lastName.charAt(0)}`,
          carEmail: findCar.email,
          carContact: fetchCar.contact,
          isOffline: form.isOffline || false, // Set isOffline based on the checkbox value
        });

        console.log('data', data);

        if ('error' in data) {
          toast.error(data.message);
        } else {
          toast.success(`PTLF for ${form.shopName} created successfully`);

          router.push('/');
        }
      } catch (error) {
        console.log(error);
        toast.error('Error submitting form');
      }
    },
    (err) => {
      console.log(err);
      toast.error('Missing form values.');
    }
  );

  const renderContactDetails = (
    <Card>
      <CardHeader
        title="SECTION 2 - TENANT CONTACT DETAILS"
        subheader="Leasing and Tenant Contact Details"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        {/* <Field.Text name="tenantDetails.retailerGroup" label="Parent Company/ Group" />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="tenantDetails.parentCompany" label="Proposed Tenant's Company Name" />
          <Field.Text name="CompanyCode" label="Company Code" />
        </Box>

        <Field.Text name="tenantDetails.shop" label="Proposed Shop / Trade Name" /> */}
        <AutocompleteField
          name="parentCompanyId"
          label="2.1 Parent Company/ Group"
          options={companies.filter((item) => item.isParentCompany)}
          getOptionLabel={(option) => option.name}
          disabled={companies.filter((item) => item.isParentCompany).length === 0}
        />

        {/* <Field.Select name="companyId" label="Company" placeholder="Select Parent Company">
          {companies
            .filter((item) => !item.isParentCompany)
            .map((company) => (
              <MenuItem key={company.id} value={company.id}>
                {company.name}
              </MenuItem>
            ))}
        </Field.Select> */}

        <AutocompleteField
          name="companyId"
          label="2.2 Company"
          options={companies}
          getOptionLabel={(option) => option.name}
          disabled={companies.length === 0}
        />

        <Field.Text name="formFields.permittedUse" label="2.4 Permitted Use" multiline rows={4} />

        {/* Leassee Contact Details*/}
        <Field.Text name="formFields.contactPerson1Address" label="2.5 Leassee Address" />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          {/* <Field.Text name="tenantDetails.leasingContactName1" label="Leasing Contact Person" />
          <Field.Text name="tenantDetails.leasingContactDesignation1" label="Designation" />
          <Field.Text name="tenantDetails.leasingContactNumber1" label="Telephone / Mobile Number" />
          <Field.Text name="tenantDetails.leasingContactEmail1" label="Email" /> */}
          {/* <Field.Select
            name='formFields.contactPerson1'
            label="Leasing Contact Person"
            placeholder='Select Leasing Contact Person'
          >
            {userList.map((user) => (
              <MenuItem key={user.id} value={user.id}>
                {user.firstName} {user.lastName}
              </MenuItem>
            ))}
          </Field.Select> */}
          <Field.Text name="formFields.contactPerson1" label="2.5 Leasing Contact Person" />
          <Field.Text name="formFields.contactPersons1Designation" label="Designation" />
          <Field.Text name="formFields.contactPersons1Email" label="Email" />
          <Field.Text name="formFields.contactPersons1Number" label="Telephone / Mobile Number" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        {!showSecondaryContact.value && (
          <Button
            startIcon={<Iconify icon="eva:plus-fill" />}
            onClick={showSecondaryContact.onTrue}
            variant="text"
            sx={{
              alignSelf: 'flex-start',
              color: 'text.secondary',
              '&:hover': {
                backgroundColor: 'action.hover',
              },
              '& .MuiButton-startIcon': {
                color: 'primary.main',
              },
            }}
          >
            Add Secondary Leasing Contact Person (Optional)
          </Button>
        )}

        {showSecondaryContact.value && (
          <>
            <Box
              columnGap={2}
              rowGap={3}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                md: 'repeat(2, 1fr)',
              }}
            >
              <Field.Text name="formFields.contactPerson2" label="Leasing Contact Person" />
              <Field.Text name="formFields.contactPersons2Designation" label="Designation" />
              <Field.Text name="formFields.contactPersons2Email" label="Email" />
              <Field.Text
                name="formFields.contactPersons2Number"
                label="Telephone / Mobile Number"
              />
            </Box>

            <Button
              startIcon={<Iconify icon="eva:trash-2-fill" />}
              onClick={showSecondaryContact.onFalse}
              variant="text"
              sx={{
                alignSelf: 'flex-start',
                color: 'error.main',
                '&:hover': {
                  backgroundColor: 'error.lighter',
                },
                '& .MuiButton-startIcon': {
                  color: 'error.main',
                },
              }}
            >
              Remove Secondary Contact Person
            </Button>
          </>
        )}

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
          <Field.Text name="formFields.contactPerson3" label="2.7 RDD Contact Person" />
          <Field.Text name="formFields.contactPersons3Designation" label="Designation" />
          <Field.Text name="formFields.contactPersons3Email" label="Email" />
          <Field.Text name="formFields.contactPersons3Number" label="Telephone / Mobile Number" />
        </Box>

        <Field.Text name="formFields.contactPerson2Address" label="2.8 Office Address" />

        {/* <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text name="tenantDetails.leasingContactName2" label="Leasing Contact Person" />
          <Field.Text name="tenantDetails.leasingContactDesignation2" label="Designation" />
          <Field.Text name="tenantDetails.leasingContactNumber2" label="Telephone / Mobile Number" />
          <Field.Text name="tenantDetails.leasingContactEmail2" label="Email" />
        </Box> */}

        {/* <Field.Text name="tenantDetails.officeAddress" label="Office Address" multiline rows={4} /> */}
        <Field.Text name="tenantDetails.contactComments" label="2.9 Comments" multiline rows={2} />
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
          <Field.Text name="formFields.Term" type="string" label="3.1 Term" />
          <Field.Text
            name="formFields.fitOutPeriodDays"
            label="3.3 Fit Out Period (Days)"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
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
            name="formFields.commencementDate"
            label="3.2 Estimated Fit Out Commencement Date"
          />
          <Field.Text name="CommencementComment" label="Comment" />

          <Field.DatePicker
            name="formFields.estimatedOpeningDate"
            label=" 3.4 Estimated Opening Date"
          />
          <Field.Text name="formFields.estimatedOpeningComment" label="Comment" />

          <Field.DatePicker name="formFields.leaseExpiryDate" label="3.5 Lease Expiry Date" />
          <Field.Text name="formFields.leaseExpiryComment" label="Comment" />

          <Field.DatePicker
            name="formFields.buildingOpeningDate"
            label="3.6 Building Opening Date"
          />
          <Field.Text name="formFields.buildingOpeningComment" label="Comment" />

          <Field.DatePicker name="formFields.handOverDate" label="3.7 Date of Handover" />
          <Field.Text name="formFields.handoverComment" label="Comment" />

          <Field.DatePicker
            name="formFields.conceptDesignDate"
            label="3.8 Concept Design Submission"
          />
          <Field.Text name="formFields.conceptDesignComment" label="Comment" />

          <Field.DatePicker
            name="formFields.detailedDesignDate"
            label="3.9 Detailed Design Submission"
          />
          <Field.Text name="formFields.detailedDesignComment" label="Comment" />
        </Box>
        {/* <Field.DatePicker name="estimatedTradeDate" label="Estimated Trade Date" /> */}
      </Stack>
    </Card>
  );

  const staticNotes = [
    {
      id: 1,
      text: 'The Lessee acknowledges, confirms and agrees that the Premises shall be in "shell and core".',
    },
    {
      id: 2,
      text: `The Lessee acknowledges, confirms and agrees that the proposed Building Opening Date of ${buildingOpeningDate} and the proposed Date of Handover of ${handOverDate} are tentative and non-binding and may be subject to variation(s). In such a case, the Lessor shall notify the Lessee of the likely variation and the revised Building Opening Date and the revised Date of Handover, respectively. The Lessor is entitled to give more than one notice of variation provided the total of such variations will not exceed three (3) months from the initially planned Building Opening Date and the initially planned Date of Handover, respectively. Any such variation(s) will not entail any liability on the part of the Lessor, however, in such an event, the Rent Commencement Date and the Lease Expiry Date will be revised accordingly.`,
    },
  ];

  const [newNotes, setNewNotes] = useState<Array<{ id: number; text: string }>>([]);

  const addNote = () => {
    const newId = newNotes.length + 3; // Always add the next sequential number
    setNewNotes([...newNotes, { id: newId, text: '' }]);
  };

  const removeNote = (id: number) => {
    const filteredNotes = newNotes.filter((note) => note.id !== id);
    // Renumber the remaining notes to maintain sequential order
    const renumberedNotes = filteredNotes.map((note, index) => ({
      ...note,
      id: index + 3, // Start from 3 since 1 and 2 are static
    }));
    setNewNotes(renumberedNotes);
  };

  const updateNote = (id: number, text: string) => {
    setNewNotes(newNotes.map((note) => (note.id === id ? { ...note, text } : note)));
  };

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
                  <TableCell sx={{ width: '10%' }}>
                    <IconButton onClick={() => removeNote(note.id)} color="error" size="small">
                      <Iconify icon="eva:trash-2-fill" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button variant="outlined" onClick={addNote} sx={{ minWidth: 120 }}>
            Add Note
          </Button>
        </Box>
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
        <Field.Text name="formFields.leasingAdminName" label="5.1 Leasing Admin" />
        <Field.DatePicker name="formFields.dateIssued" label="Date Issued" />
        <Field.Text name="formFields.approvedLeasingName" label="Approved - Leasing" />
      </Stack>
    </Card>
  );

  const renderNotifyKickOff = (
    <Card>
      <CardHeader
        title="NOTIFICATION TO PROCEED WITH KICK OFF"
        subheader="Tenant Coordination Team"
        sx={{ mb: 3 }}
      />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="formFields.notifiedBy" label="Notified By" />
        <Field.DatePicker name="formFields.dateContacted" label="Date Contacted" />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        {/* Offline Submission Checkbox */}
        <Field.Checkbox name="isOffline" label="Offline Submission" sx={{ mb: 2 }} />
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          Submit
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <DashboardContent>
      <div id="form01">
        <Form methods={methods} onSubmit={onSubmit}>
          <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
            {/* {renderTenancy} */}
            <FormInformation
              isApproved={false}
              description="PROPOSAL TO LEASE FORM"
              edit
              unitList={units}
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
            {/* {renderNotifyKickOff} */}
            {renderActions}
          </Stack>
        </Form>
      </div>
    </DashboardContent>
  );
}
