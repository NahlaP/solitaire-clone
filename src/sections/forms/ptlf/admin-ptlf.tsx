"use client";

import { toast } from 'sonner';
import React, { useEffect, useMemo, useState } from 'react';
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

import { Form, Field } from 'src/components/hook-form';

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
import UserDialog from 'src/sections/user-main/view/user-dialog';
import { form } from 'src/theme/core/components/form';
import { useAuthContext } from 'src/auth/hooks';
import { dA } from '@fullcalendar/core/internal-common';
import { useUserStore } from 'src/store/useUserStore';
import { getUserDetails } from 'src/sections/unit-main/view/unit-functions';

export default function AdminPtlf() {
  const router = useRouter();

  const loadingSave = useBoolean();

  const loadingSend = useBoolean();


  const { user } = useAuthContext();

  const [units, setUnits] = useState<Unit[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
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

  // fetch company list
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const { data } = await awsAxios.get('/companies');
        const response = data as ICompanyList[];
        if (Array.isArray(response) && response.length > 0) {
          setCompanies(() =>
            response.map((item) => ({
              id: item.PK,
              name: item.GSI1SK.split('#')[1],
              isParentCompany: item.GSI1SK.split('#')[2] === 'PARENT',
              isOrphan: item.GSI1SK.split('#')[3] === 'ORPHAN',
              parentCompanyId: item.GSI1SK.split('#')[4],
            }))
          );
        }
      } catch (err) {
        toast.error('Error fetching companies');
      }
    };
    fetchCompanies();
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
      createdBy: user?.PK || "",
      statusId: 1,
    }))
  }, [])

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

  useEffect(() => {
    if (values.unitId) {
      const selectedUnit = units.find((unit) => unit.id === values.unitId);
      if (selectedUnit) {
        const fetchData = async () => {
          try {
            const { data } = await awsAxios.get(`${UNITAPI}/${encodeURIComponent(selectedUnit.id)}`);
            console.log("unit data", data);
            const response = data[0] as IUnit;

            if (response) {
              reset((prevValues) => ({
                ...prevValues,
                unitNumber: response.unitNumber,
                floor: response.floor,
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
        }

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
          categoryName : selectedCategory.name,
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
          subcategoryName : selectedSubcategory.name,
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
          companyName : selectedCompany.name,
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
          parentCompanyName : selectedParentCompany.name,
        }));
      }
    }
  }, [values?.parentCompanyId]);

  // // set tar delivery fields
  // useEffect(() => {
  //   const deliveryId = values?.deliveryId;

  //   if (deliveryId) {
  //     const selectedDelivery = users.find((user) => user.id === deliveryId);

  //     if (selectedDelivery) {
  //       reset((prevValues) => ({
  //         ...prevValues,
  //         deliveryId : selectedDelivery.id,
  //         deliveryEmail : selectedDelivery.email,
  //         deliveryFirstName : selectedDelivery.firstName,
  //         deliveryLastName : selectedDelivery.lastName,
  //         deliveryInitials : `${selectedDelivery.firstName.charAt(0)}${selectedDelivery.lastName.charAt(0)}`,
  //       }));
  //     }
  //   }
  // }, [values?.deliveryId]);

  // // set designer fields
  // useEffect(() => {
  //   const designerId = values?.designerId;
  //   if (designerId) {
  //     const selectedDesigner = users.find((user) => user.id === designerId);
  //     if (selectedDesigner) {
  //       reset((prevValues) => ({
  //         ...prevValues,
  //         designerId: selectedDesigner.id,
  //         designerEmail: selectedDesigner.email,
  //         designerFirstName: selectedDesigner.firstName,
  //         designerLastName: selectedDesigner.lastName,
  //         designerInitials: `${selectedDesigner.firstName.charAt(0)}${selectedDesigner.lastName.charAt(0)}`,
  //       }));
  //     }
  //   }
  // }, [values?.designerId]);

  const onSubmit = handleSubmit(async (form) => {

    const findCar = userList.find(user => user.role === "CAR");

    if (!findCar) {
      toast.error("No CAR found");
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
      });

      console.log("data", data);

      if ("error" in data) {

        toast.error(data.message);

      } else {

        toast.success(`PTLF for ${form.shopName} created successfully`);

        router.push("/");

      }

    } catch (error) {
      console.log(error);
      toast.error("Error submitting form");
    }
  }, (err) => {
    console.log(err);
    toast.error("Missing form values.")
  });


  const renderContactDetails = (
    <Card>
      <CardHeader
        title="TENANT CONTACT DETAILS"
        subheader="Leasing and Tenant Contact Details"
        sx={{ mb: 3 }}
      />
      <Divider />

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
        <Field.Select
          name="parentCompanyId"
          label="Parent Company/ Group"
          placeholder='Select Parent Company'
          
        >
          {companies.filter(item => item.isParentCompany).map((company) => (
            <MenuItem key={company.id} value={company.id}>
              {company.name}
            </MenuItem>
          ))}
        </Field.Select>

        <Field.Select
          name="companyId"
          label="Company"
          placeholder='Select Parent Company'
          // onChange={setCompanyName}
        >
          {companies.filter(item => !item.isParentCompany).map((company) => (
            <MenuItem key={company.id} value={company.id}>
              {company.name}
            </MenuItem>
          ))}
        </Field.Select>

        <Field.Text name="formFields.permittedUse" label="Permitted Use" multiline rows={4} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(1, 1fr)',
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
          <Field.Text
            name='formFields.contactPerson1'
            label="Leasing Contact Person"
          />
        </Box>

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
        <Field.Text name="tenantDetails.contactComments" label="Comments" multiline rows={4} />
      </Stack>
    </Card>
  );

  const renderKeyDates = (
    <Card>
      <CardHeader
        title="KEY DATES AS PER OFFER LETTER"
        subheader="Design, Handover and Fit Out Dates"
        sx={{ mb: 3 }}
      />
      <Divider />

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
          <Field.Text name="formFields.Term" label="Term" />
          <Field.Text
            name="formFields.fitOutPeriodDays"
            label="Fit Out Period (Days)"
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
            label="Estimated Fit Out Commencement Date"
          />
          <Field.Text name="CommencementComment" label="Comment" />

          <Field.DatePicker name="formFields.estimatedOpeningDate" label="Estimated Opening Date" />
          <Field.Text name="formFields.estimatedOpeningComment" label="Comment" />

          <Field.DatePicker name="formFields.leaseExpiryDate" label="Lease Expiry Date" />
          <Field.Text name="formFields.leaseExpiryComment" label="Comment" />

          <Field.DatePicker name="formFields.buildingOpeningDate" label="Building Opening Date" />
          <Field.Text name="formFields.buildingOpeningComment" label="Comment" />

          <Field.DatePicker name="formFields.handOverDate" label="Date of Handover" />
          <Field.Text name="formFields.handoverComment" label="Comment" />

          <Field.DatePicker name="formFields.conceptDesignDate" label="Concept Design Submission" />
          <Field.Text name="formFields.conceptDesignComment" label="Comment" />

          <Field.DatePicker name="formFields.detailedDesignDate" label="Detailed Design Submission" />
          <Field.Text name="formFields.detailedDesignComment" label="Comment" />
        </Box>
        <Field.DatePicker name="estimatedTradeDate" label="Estimated Trade Date" />
      </Stack>
    </Card>
  );

  const renderNotes = (
    <Card>
      <CardHeader title="NOTES" subheader="Lessee Terms and Conditions" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Editor  name="Notes" sx={{ color: 'text.secondary', textAlign: 'justify' }}  />
      </Stack>
    </Card>
  );

  const renderNotificationToReleaseUnitDrawings = (
    <Card>
      <CardHeader
        title="NOTIFICATION TO RELEASE UNIT DRAWINGS"
        subheader="Leasing Admin, Approved Leasing"
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="formFields.leasingAdminName" label="Leasing Admin" />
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
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="formFields.notifiedBy" label="Notified By" />
        <Field.DatePicker name="formFields.dateContacted" label="Date Contacted" />
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
          Submit
        </LoadingButton>
      
      </Stack>
    </Box>
  );

  return (
    <DashboardContent>
    <div id='form01'>
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {/* {renderTenancy} */}
        <FormInformation isApproved={false} description='PROPOSAL TO LEASE FORM' edit unitList={units} categoryList={categories} />
        {renderContactDetails}
        {renderKeyDates}
        {/* {renderNotes} */}
        {renderNotificationToReleaseUnitDrawings}
        {renderNotifyKickOff}
        {renderActions}
      </Stack>
    </Form>
    </div>
    </DashboardContent>
  );
}