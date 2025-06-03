export enum TicketType {
  Admin = 'Admin',
  RDDProcess = 'RDD Process',
  Technical = 'Technical',
}

export enum AdminSubType {
  Unit = 'Unit',
  User = 'User',
  Tenants = 'Tenants',
  Companies = 'Companies',
  Categories = 'Categories',
}

export enum RDDProcessSubType {
  Units = 'Units',
}

export type ITicket = {
  id: string;
  status: string;
  type: TicketType;
  dateSubmitted: string;
  subject: string;
}

export interface IUploadUrl {
  fileKey:string;
  fileName:string;
  uploadUrl:string;
}

export interface ITicketMain {
  ticketId: string; // Maps to "ticketId"
  subject: string; // Maps to "subject"
  dateClosed: string | null; // Maps to "dateClosed"
  submitterId: string; // Maps to "submitterId"
  status: 'Open' | 'In-Progress' | 'Closed'; // Maps to "status"
  createdAt: string; // Maps to "createdAt"
  updatedBy: string; // Maps to "updatedBy"
  isDeleted: boolean; // Maps to "isDeleted"
  GSI1SK: string; // Maps to "GSI1SK"
  unitId: string; // Maps to "unitId"
  createdBy: string; // Maps to "createdBy"
  GSI2SK: string; // Maps to "GSI2SK"
  GSI2PK: string; // Maps to "GSI2PK"
  GSI1PK: string; // Maps to "GSI1PK"
  subCategory: string; // Maps to "subCategory"
  resolution?: string
  updatedAt: string; // Maps to "updatedAt"
  category: string; // Maps to "category"
  SK: string; // Maps to "SK"
  description: string; // Maps to "description"
  PK: string; // Maps to "PK"
  dateSubmitted: string; // Maps to "dateSubmitted"
  submitterName: string; // Maps to "submitterName"
  uploads: {
    downloadUrl: string;
    fileKey: string;
    fileName: string;
  }[]
}

export interface ITicketList {
  subject: string; // Maps to "subject"
  GSI1PK: string; // Maps to "GSI1PK"
  subCategory: string; // Maps to "subCategory"
  status: string; // Maps to "status"
  category: string; // Maps to "category"
  SK: string; // Maps to "SK"
  isDeleted: boolean; // Maps to "isDeleted"
  PK: string; // Maps to "PK"
  GSI1SK?: string; // Maps to "GSI1SK"
  GSI2SK?: string; // Maps to "GSI2SK"
}

export interface ITicketForm {
  subject: string; // Maps to "subject"
  description: string; // Maps to "description"
  category: string; // Maps to "category"
  subCategory: string; // Maps to "subCategory"
  submitterId: string; // Maps to "submitterId"
  submitterName: string; // Maps to "submitterName"
  assignedToId?: string; // Maps to "assignedToId"
  assignedToName?: string; // Maps to "assignedToName"
  sendNotifications: boolean; // Maps to "sendNotifications"
}

export interface ITicketInput {
  subject: string; // Maps to "subject"
  description: string; // Maps to "description"
  category: string; // Maps to "category"
  subCategory: string; // Maps to "subCategory"
}

export function extractTicketFromString(input: string) {
  const parts = input.split("#"); // Split the string by "#"

  // Map the extracted parts into an object
  const result = {
    status: parts[1], // Extract "Open"
    category: parts[3], // Extract "Admin"
    subject: parts[5], // Extract "Pre-configure Units"
    date: parts[7], // Extract "2025-04-17T19:06:25.270Z"
  };

  return result;
}
