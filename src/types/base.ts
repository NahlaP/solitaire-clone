import { z } from "zod";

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
}

export const BaseFormSchema = z.object({
  unitId: z.string().min(1, "Unit ID is required"), // Must be a non-empty string
  formId: z.number().int().positive("Form ID must be a positive integer"), // Must be a positive integer
  unitNumber: z.string().min(1, "Unit Number is required"), // Must be a non-empty string
  shopName: z.string().min(1, "Shop Name is required"), // Must be a non-empty string
  floor: z.string().min(1, "Floor is required"), // Must be a non-empty string
  deliveryId: z.string().optional(), // Optional string
  deliveryFirstName: z.string().optional(), // Optional string
  deliveryLastName: z.string().optional(), // Optional string
  deliveryInitials: z.string().optional(), // Optional string
  deliveryEmail: z.string().email("Delivery Email must be a valid email").optional(), // Optional valid email
  designerId: z.string().optional(), // Optional string
  designerFirstName: z.string().optional(), // Optional string
  designerLastName: z.string().optional(), // Optional string
  designerInitials: z.string().optional(), // Optional string
  designerEmail: z.string().email("Designer Email must be a valid email").optional(), // Optional valid email
  tarId: z.string().optional(), // Optional string
  tarFirstName: z.string().optional(), // Optional string
  tarLastName: z.string().optional(), // Optional string
  tarInitials: z.string().optional(), // Optional string
  tarEmail: z.string().email("TAR Email must be a valid email").optional(), // Optional valid email
  companyId: z.string().min(1, "Company ID is required"), // Must be a non-empty string
  companyName: z.string().min(1, "Company Name is required"), // Must be a non-empty string
  parentCompanyId: z.string().min(1, "Parent Company ID is required"), // Must be a non-empty string
  parentCompanyName: z.string().min(1, "Parent Company Name is required"), // Must be a non-empty string
  statusId: z.number().int().positive("Status ID must be a positive integer").optional(), // Must be a positive integer
  createdBy: z.string().min(1, "Created By is required"), // Must be a non-empty string
  estimatedTradeDate: z.string().datetime({ offset: true }), // Must be a valid ISO date string
  categoryId: z.string().min(1, "Category ID is required"), // Must be a non-empty string
  categoryName: z.string().min(1, "Category Name is required"), // Must be a non-empty string
  subcategoryId: z.string().min(1, "Subcategory ID is required"), // Must be a non-empty string
  subcategoryName: z.string().min(1, "Subcategory Name is required"), // Must be a non-empty string
});

export type BaseFormSchemaType = z.infer<typeof BaseFormSchema>;