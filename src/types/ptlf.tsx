import { z } from 'zod';
import { BaseFormSchema, IBaseForm } from './base';
import TenantList from 'src/sections/tenant/tenant-list';

export const POSTPTLFAPI = '/forms' as const;

export interface Note {
  id: number;
  text: string;
}

export interface IPostPtlf extends IBaseForm {
  formFields: {
    permittedUse: string;
    areaComment: string;
    commencementDate: string;
    commencementComment: string;
    estimatedOpeningDate: string;
    estimatedOpeningComment: string;
    leaseExpiryDate: string;
    leaseExpiryComment: string;
    buildingOpeningDate: string;
    buildingOpeningComment: string;
    handOverDate: string;
    handoverComment: string;
    conceptDesignDate: string;
    conceptDesignComment: string;
    detailedDesignDate: string;
    detailedDesignComment: string;
    notifiedBy?: string;
    dateContacted?: string;
    // leasing admin section
    leasingAdminName: string;
    dateIssued: string;
    approvedLeasingName: string;
    // additional fields
    contactPerson1Address: string;
    contactPerson1: string;
    contactPersons1Designation: string;
    contactPersons1Email: string;
    contactPersons1Number: string;
    contactPerson2: string;
    contactPersons2Designation: string;
    contactPersons2Email: string;
    contactPersons2Number: string;
    contactPerson2Address: string;
    contactPerson3: string;
    contactPersons3Designation: string;
    contactPersons3Email: string;
    contactPersons3Number: string;
    tenantComments?: string;
    fitOutPeriodDays: number;
    Term: string;
    notes?: Note[];
  };
  isOffline?: boolean; // Optional boolean to trigger offline process
}

export const PostPtlfSchema = BaseFormSchema.merge(
  z.object({
    formFields: z.object({
      permittedUse: z.string().min(1, 'Permitted Use is required'), // Non-empty string
      areaComment: z.string().optional(), // Optional string
      commencementDate: z.string().min(1, 'Commencement Date is required'), // Non-empty string
      commencementComment: z.string().optional(), // Optional string
      estimatedOpeningDate: z.string().min(1, 'Estimated Opening Date is required'), // Non-empty string
      estimatedOpeningComment: z.string().optional(), // Optional string
      leaseExpiryDate: z.string().min(1, 'Lease Expiry Date is required'), // Non-empty string
      leaseExpiryComment: z.string().optional(), // Optional string
      buildingOpeningDate: z.string().min(1, 'Building Opening Date is required'), // Non-empty string
      buildingOpeningComment: z.string().optional(), // Optional string
      handOverDate: z.string().min(1, 'Hand Over Date is required'), // Non-empty string
      handoverComment: z.string().optional(), // Optional string
      conceptDesignDate: z.string().min(1, 'Concept Design Date is required'), // Non-empty string
      conceptDesignComment: z.string().optional(), // Optional string
      detailedDesignDate: z.string().min(1, 'Detailed Design Date is required'), // Non-empty string
      detailedDesignComment: z.string().optional(), // Optional string
      dateIssued: z.string().min(1, 'Date Issued is required'), // Non-empty string
      notifiedBy: z.string().optional(), // Non-empty string
      dateContacted: z.string().optional(), // Non-empty string
      contactPerson1: z.string().min(1, 'Contact Person 1 is required'), // Non-empty string
      tenantComments: z.string().optional(), // Optional string
      leasingAdminName: z.string().min(1, 'Leasing Admin Name is required'), // Non-empty string
      approvedLeasingName: z.string().min(1, 'Approved Leasing Name is required'), // Non-empty string
      fitOutPeriodDays: z.number().min(1, 'Fit Out Period Days is required'), // Non-empty string
      Term: z.string().min(1, 'Term is required'), // Non-empty string
      contactPersons1Designation: z.string().min(1, 'Contact Person 1 Designation is required'), // Non-empty string
      contactPersons1Email: z
        .string()
        .email('Invalid email format')
        .min(1, 'Contact Person 1 Email is required'), // Non-empty string with email validation
      contactPersons1Number: z.string().min(1, 'Contact Person 1 Number is required'), // Non-empty string
      notes: z
        .array(
          z.object({
            id: z.number(),
            text: z.string(),
          })
        )
        .optional(), // Optional array of notes
    }),
    isOffline: z.boolean().optional(), // Optional boolean to trigger offline process
  })
);

export type PostPtlfSchemaType = z.infer<typeof PostPtlfSchema>;
