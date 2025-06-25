import { z } from 'zod';
import { IAddSignature, ISignatureUrls } from './signature';

export interface IUpload {
  field: string;
  fileName: string;
  fileKey: string;
  downloadUrl: string;
}

export interface IUploadUrl {
  field: string;
  fileName: string;
  fileKey: string;
  uploadUrl: string;
}

export interface IBaseForm {
  unitId: string; // e.g., "UNIT#1234"
  formId: number; // e.g., 5
  unitNumber: string; // e.g., "GF-01"
  shopName: string; // e.g., "Coffee Shop"
  zone: string; // e.g., "Zone A"
  floor: string; // e.g., "Ground Floor"
  deliveryId?: string; // e.g., "USER#123" (optional)
  deliveryFirstName?: string; // e.g., "John" (optional)
  deliveryLastName?: string; // e.g., "Delivery" (optional)
  deliveryInitials?: string; // e.g., "JD" (optional)
  deliveryEmail?: string; // e.g., "john@example.com" (optional)
  designerId?: string; // e.g., "USER#456" (optional)
  designerFirstName?: string; // e.g., "Jane" (optional)
  designerLastName?: string; // e.g., "Designer" (optional)
  designerInitials?: string; // e.g., "JD" (optional)
  designerEmail?: string; // e.g., "jane@example.com" (optional)
  tarId?: string; // e.g., "USER#789" (optional)
  tarFirstName?: string; // e.g., "Tom" (optional)
  tarLastName?: string; // e.g., "Client" (optional)
  tarInitials?: string; // e.g., "TC" (optional)
  tarEmail?: string; // e.g., "tom@example.com" (optional)
  carId: string; // e.g., "USER#456" (mandatory)
  carFirstName: string; // e.g., "Car" (mandatory)
  carLastName: string; // e.g., "Driver" (mandatory)
  carEmail: string; // e.g., "car@example.com" (mandatory)
  carContact: string; // e.g., "1234567890" (mandatory)
  companyId: string; // e.g., "COMPANY#123"
  companyName: string; // e.g., "Example Company"
  parentCompanyId: string; // e.g., "COMPANY#456"
  parentCompanyName: string; // e.g., "Parent Company"
  statusId?: number; // e.g., 1
  createdBy: string; // e.g., "USER#123"
  estimatedTradeDate: string; // ISO date string, e.g., "2023-05-15T00:00:00.000Z"
  categoryId: string; // e.g., "CAT#001"
  categoryName: string; // e.g., "Category Name"
  subcategoryId: string; // e.g., "CAT#002"
  subcategoryName: string; // e.g., "Subcategory Name"
  reviewerComments?: string;
  createdByName: string; // e.g., "John Doe"
  updatedByName: string; // e.g., "Jane Doe"
  userName: string; // e.g., "John Doe
  uploads: IUpload[]; // Array of file objects
  reviewerUploads?: IUpload[]; // Array of file objects
  signatures: IAddSignature[];
  signatureUrls: ISignatureUrls[];
}

export const BaseFormSchema = z.object({
  unitId: z.string().min(1, 'Unit ID is required'), // Must be a non-empty string
  formId: z.number().int().positive('Form ID must be a positive integer'), // Must be a positive integer
  unitNumber: z.string().min(1, 'Unit Number is required'), // Must be a non-empty string
  shopName: z.string().min(1, 'Shop Name is required'), // Must be a non-empty string
  floor: z.string().min(1, 'Floor is required'), // Must be a non-empty string
  deliveryId: z.string().optional(), // Optional string
  deliveryFirstName: z.string().optional(), // Optional string
  deliveryLastName: z.string().optional(), // Optional string
  deliveryInitials: z.string().optional(), // Optional string
  deliveryEmail: z.string().optional(), // Optional valid email
  designerId: z.string().optional(), // Optional string
  designerFirstName: z.string().optional(), // Optional string
  designerLastName: z.string().optional(), // Optional string
  designerInitials: z.string().optional(), // Optional string
  designerEmail: z.string().optional(), // Optional valid email
  tarId: z.string().optional(), // Optional string
  tarFirstName: z.string().optional(), // Optional string
  tarLastName: z.string().optional(), // Optional string
  tarInitials: z.string().optional(), // Optional string
  tarEmail: z.string().optional(), // Optional valid email
  carId: z.string().optional(), // Must be a non-empty string
  carFirstName: z.string().optional(), // Must be a non-empty string
  carLastName: z.string().optional(), // Must be a non-empty string
  carEmail: z.string().optional(), // Must be a valid email
  carContact: z.string().optional(), // Must be a non-empty string
  companyId: z.string().min(1, 'Company ID is required'), // Must be a non-empty string
  companyName: z.string().min(1, 'Company Name is required'), // Must be a non-empty string
  parentCompanyId: z.string().min(1, 'Parent Company ID is required'), // Must be a non-empty string
  parentCompanyName: z.string().min(1, 'Parent Company Name is required'), // Must be a non-empty string
  statusId: z.number().int().optional(), // Must be a positive integer
  createdBy: z.string().min(1, 'Created By is required'), // Must be a non-empty string
  estimatedTradeDate: z.string().datetime({ offset: true }), // Must be a valid ISO date string
  categoryId: z.string().min(1, 'Category ID is required'), // Must be a non-empty string
  categoryName: z.string().optional(), // Must be a non-empty string
  subcategoryId: z.string().min(1, 'Subcategory ID is required'), // Must be a non-empty string
  subcategoryName: z.string().optional(), // Must be a non-empty string
  createdByName: z.string().optional(), // Must be a non-empty string
  updatedByName: z.string().optional(), // Must be a non-empty string
  userName: z.string().optional(), // Must be a non-empty string
  uploads: z
    .array(
      z.object({
        field: z.string().min(1, 'Field is required'), // Must be a non-empty string
        fileName: z.string().min(1, 'File Name is required'), // Must be a non-empty string
        fileKey: z.string().min(1, 'File Key is required'), // Must be a non-empty string
        downloadUrl: z.string().url('Invalid URL'), // Must be a valid URL
      })
    )
    .optional(), // Optional array of file objects
  reviewerUploads: z
    .array(
      z.object({
        field: z.string().min(1, 'Field is required'), // Must be a non-empty string
        fileName: z.string().min(1, 'File Name is required'), // Must be a non-empty string
        fileKey: z.string().min(1, 'File Key is required'), // Must be a non-empty string
        downloadUrl: z.string().url('Invalid URL'), // Must be a valid URL
      })
    )
    .optional(), // Optional array of file objects
  signatures: z
    .array(
      z.object({
        userId: z.string().min(1, 'User ID is required'), // Must be a non-empty string
        name: z.string().min(1, 'Name is required'), // Must be a non-empty string
        dateSigned: z.string().datetime({ offset: true }), // Must be a valid ISO date string
        field: z.string().min(1, 'Field is required'), // Must be a non-empty string
        copyFromProfile: z.boolean(), // Must be a boolean
      })
    )
    .optional(), // Optional array of signatures
  signatureUrls: z
    .array(
      z.object({
        signatureId: z.string().min(1, 'Signature ID is required'), // Must be a non-empty string
        userId: z.string().min(1, 'User ID is required'), // Must be a non-empty string
        name: z.string().min(1, 'Name is required'), // Must be a non-empty string
        field: z.string().min(1, 'Field is required'), // Must be a non-empty string
        fileKey: z.string().min(1, 'File Key is required'), // Must be a non-empty string
        copiedFromProfile: z.boolean(), // Must be a boolean
        originalFileKey: z.string().optional(), // Optional string for original file key
        downloadUrl: z.string().url('Invalid URL'), // Must be a valid URL
        dateSigned: z.string().datetime({ offset: true }), // Must be a valid ISO date string
      })
    )
    .optional(), // Optional array of signature URLs
  reviewerComments: z.string().optional(), // Optional string for reviewer comments
  createdAt: z.string().optional(), // Optional ISO date string
});

export type BaseFormSchemaType = z.infer<typeof BaseFormSchema>;

export interface IResponseForm {
  'GSI-Delivery-Units-SK': string;
  carContact: string;
  companyId: string;
  formId: number;
  carFirstName: string;
  updatedBy: string;
  isDeleted: boolean;
  tarFirstName: string;
  designerId: string;
  createdBy: string;
  deliveryFirstName: string;
  shopName: string;
  designerInitials: string;
  designerFirstName: string;
  'GSI-Designer-Units-SK': string;
  SK: string;
  parentCompanyId: string;
  rddLeadInitials: string;
  tarLastName: string;
  subcategoryId: string;
  rddLeadFirstName: string;
  createdAt: string;
  floor: string;
  uploads: IUpload[]; // Assuming this is an array of files or objects
  tarContact: string;
  carEmail: string;
  designerEmail: string;
  deliveryEmail: string;
  'GSI-Designer-Units-PK': string;
  mepFirstName: string;
  PK: string;
  mepEmail: string;
  categoryName: string;
  customFields: Record<string, any>; // Assuming this is a key-value object
  subcategoryName: string;
  unitId: string;
  deliveryContact: string;
  mepLastName: string;
  tarInitials: string;
  deliveryId: string;
  deliveryInitials: string;
  formFields: {
    buildingOpeningDate: string;
    dateIssued: string;
    conceptDesignDate: string;
    permittedUse: string;
    handOverDate: string;
    approvedLeasingName: string;
    estimatedOpeningDate: string;
    leasingAdminName: string;
    Term: string;
    detailedDesignDate: string;
    commencementDate: string;
    dateContacted: string;
    leaseExpiryDate: string;
    notifiedBy: string;
    contactPerson1: string;
    fitOutPeriodDays: number;
  };
  mepId: string;
  categoryId: string;
  rddLeadLastName: string;
  mepInitials: string;
  'GSI-Units-SK': string;
  designerContact: string;
  rddLeadId: string;
  deliveryLastName: string;
  carLastName: string;
  'GSI-Delivery-Units-PK': string;
  version: number;
  rddLeadEmail: string;
  companyName: string;
  unitNumber: string;
  tarEmail: string;
  zone: string;
  designerLastName: string;
  statusId: number;
  estimatedTradeDate: string;
  mepContact: string;
  updatedAt: string;
  'GSI-Units-PK': string;
  rddLeadContact: string;
  tarId: string;
  carId: string;
  parentCompanyName: string;
  createdByName: string;
  updatedByName: string;
  userName: string;
}
