import { em } from "@fullcalendar/core/internal-common";
import { init } from "next/dist/compiled/webpack/webpack";
import { z } from "zod";

export const USERAPI = "/users" as const;

export type IRoles = "SMT" | "CAR" | "LEAD" | "DELIVERY" | "DESIGNER" | "TAR" | "LEASING" | "MEP";

export interface IUser {
  GSI1PK: string;
  SK: string;
  isDeleted: boolean;
  PK: string;
  GSI1SK: string;
  GSI2PK: string;
  GSI2SK: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  address: string;
  initials: string;
  role: IRoles; // Enum-like roles
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  createdBy: string;
  updatedBy: string;
  isSetup?: boolean;
  units: {
    unitId: string;
    unitNumber: string;
  }[];
  signatureImage?: {
    
  }
  signatureImageDownloadUrl?: string | null; // URL to download the signature image
}

export interface IUserList {
  role: IRoles; // e.g., "SMT"
  lastName: string; // e.g., "Timbol"
  "GSI-Admin-Users-PK": string; // e.g., "USER"
  contact: string; // e.g., "12033"
  SK: string; // e.g., "META"
  isDeleted: boolean; // e.g., false
  address: string; // e.g., "Breeze TH 29"
  email: string; // e.g., "ttimbol08@gmail.com"
  PK: string; // e.g., "USER#70bc19dc-a0f1-705c-f62e-2fbc24822b3f"
  firstName: string; // e.g., "Timothy"
  initials: string; // e.g., "TT"
  "GSI-Admin-Users-SK": string; // e.g., "EMAIL#ttimbol08@gmail.com"
}

export const UserTypeSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required" }),
  lastName: z.string().min(1, { message: "Last name is required" }),
  contact: z.string().min(1, { message: "Contact is required" }),
  address: z.string().min(1, { message: "Address is required" }),
  initials: z.string().min(1, { message: "Initials are required" }),
  email: z.string().email({ message: "Email must be a valid email address" }),
  role: z.string().min(1, { message: "Role is required" }),
});

export type UserType = z.infer<typeof UserTypeSchema>;


// export function extractUserInfo(item: string) {
//   const parts = item.split('#'); // Split the string by '#'

//   if (parts.length < 5) {
//     throw new Error('Invalid format for user information');
//   }

//   return {
//     firstName: parts[1], // Extract first name
//     lastName: parts[2],  // Extract last name
//     email: parts[3],     // Extract email
//     role: parts[4],      // Extract role
//   };
// }