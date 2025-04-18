"use client";

import React, { useEffect, useState } from "react";
import { Box, Card, Stack, Divider, CardHeader, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form, Field } from "src/components/hook-form";
import { toast } from "sonner";
import { ISetupForm, SETUPAPI } from "src/types/official/setup";
import { useAuthContext } from "src/auth/hooks";
import awsAxios from "src/utils/aws-axios";
import axios from "axios";
import { useRouter } from "next/navigation";

// Custom Zod validation for File objects
const fileSchema = z
  .instanceof(File)
  .refine((file) => file.size <= 5242880, "File size must not exceed 5MB") // 5MB limit
  .refine(
    (file) =>
      ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-excel", "text/csv"].includes(file.type),
    "File must be an Excel spreadsheet (.xlsx, .xls) or CSV"
  );

const schema = z.object({
  development: z.string().min(1, "Development is required"),
  address: z.string().min(1, "Address is required"),
  firstName: z.string().min(1, "First Name is required"),
  lastName: z.string().min(1, "Last Name is required"),
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  contactNumber: z
    .string()
    .min(1, "Contact Number is required"),
  fileReference: z.array(fileSchema).min(1, "At least one file is required"),
});

export default function NewClientForm() {
  const router = useRouter();
  const { user, deleteIsSetup, checkUserSession } = useAuthContext();
  const [loading, setLoading] = useState(false); // Loading state

  const methods = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      addressCompany:"asdas",
      development: "",
      address: "",
      firstName: "",
      lastName: "",
      email: "",
      contactNumber: "",
      fileReference: [],
    },
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = methods;

  // fetch COMPANY
  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const response = await awsAxios.get(`${SETUPAPI}`);
        const companyData = response.data;

        reset({
          addressCompany: companyData.developmentAddress,
          development: companyData.developmentName,
        });
      } catch (error) {
        toast.error("Failed to fetch company data");
      }
    };

    fetchCompany();
  }, []);

  const onSubmit = async (data: any) => {
    setLoading(true); // Start loading
    try {
      const formData: ISetupForm = {
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        contactNumber: data.contactNumber,
        email: data.email,
        unitsExcel: data.fileReference[0].name,
        userId: user?.PK || "", // Replace with actual user ID
        userName: `${user?.firstName} ${user?.lastName}`, // Replace with actual user name
      };

      const createSetup = await awsAxios.put(SETUPAPI, formData);

      if ("error" in createSetup.data) {
        toast.error("Failed to create setup");
        return;
      } else {
        const { presignedUrl } = createSetup.data;

        const file = data.fileReference[0];

        const uploadResponse = await axios.put(presignedUrl, file, {
          headers: {
            "Content-Type": file.type,
          },
        });

        if (uploadResponse.status === 200) {
          toast.success("Setup created successfully");
          checkUserSession?.(); // Refresh user session
          router.push("/"); // Redirect to the home page
        } else {
          toast.error("Failed to upload file");
        }
      }
    } catch (error) {
      toast.error("An error occurred while submitting the form.");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const handleFileRemove = () => {
    methods.setValue("fileReference", []); // Update the form state
  };

  const renderClientSetup = (
    <Card>
      <CardHeader title="Development Setup" sx={{ mb: 3 }} />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Development
        </Typography>
        <Field.Text name="development" label="Development" error={!!errors.development} helperText={errors.development?.message} disabled />
        <Field.Text name="addressCompany" label="Company Address" error={!!errors.address} helperText={errors.address?.message} disabled />

        <Divider sx={{ borderStyle: "dashed" }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          RDD Lead
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: "repeat(1, 1fr)",
            md: "repeat(2, 1fr)",
          }}
        >
          <Field.Text name="firstName" label="First Name" error={!!errors.firstName} helperText={errors.firstName?.message} />
          <Field.Text name="lastName" label="Last Name" error={!!errors.lastName} helperText={errors.lastName?.message} />
          <Field.Text name="email" label="Email" error={!!errors.email} helperText={errors.email?.message} />
          <Field.Text name="contactNumber" label="Contact Number" error={!!errors.contactNumber} helperText={errors.contactNumber?.message} />
        </Box>
        <Field.Text name="address" label="Address" error={!!errors.address} helperText={errors.address?.message} />

        <Divider sx={{ borderStyle: "dashed" }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Units
        </Typography>

        <Typography variant="subtitle2" sx={{ color: "text.primary" }}>
          Conditions:
        </Typography>

        <Typography variant="subtitle2" sx={{ color: "text.primary" }}>
          1. File must be in excel spreadsheet (.xlsx, .xls) or CSV.
        </Typography>
        <Typography variant="subtitle2" sx={{ color: "text.primary" }}>
          2. File must have a maximum size of 5MB.
        </Typography>

        <Box sx={{ px: 3 }}>
          <Field.Upload
            name="fileReference"
            multiple
            maxSize={5242880} // 5MB
            onRemove={handleFileRemove}
            // @ts-ignore
            accept=".xlsx, .xls, .csv" // Restrict to specific file types
            error={!!errors.fileReference}
            helperText={errors.fileReference?.message}
            maxFiles={1}
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: "100%" }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting || loading}>
          Submit
        </LoadingButton>
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: "auto", maxWidth: { xs: 720, xl: 880 } }}>
        {renderClientSetup}
        {renderActions}
      </Stack>
    </Form>
  );
}
