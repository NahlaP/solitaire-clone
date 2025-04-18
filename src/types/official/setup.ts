export const SETUPAPI = "/setup" as const;

export interface ISetup {
  PK: "SETUP";
  SK: "META";
  developmentName: string;
  developmentAddress: string;
  firstName: string;
  lastName: string;
  address: string;
  contactNumber: string;
  email: string;
  unitsExcel: string; // File name
  unitsExcelKey: string; // S3 key
  updatedAt: string; // ISO date string
  updatedBy: string; // User identifier
  downloadUrl: string; // S3 download URL
}

export interface ISetupResponse {
  setup: ISetup;
  presignedUrl: string;
}

export interface ISetupForm {
  firstName: string;
  lastName: string;
  address: string;
  contactNumber: string;
  email: string;
  unitsExcel: string; // File name
  userId: string; // User identifier
  userName: string; // User's full name
}