export const USERAPI = "/users" as const;

export type IRoles = "SMT" | "CAR" | "LEAD" | "DELIVERY" | "DESIGNER" | "TAR" | "LEASING" | "USER";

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
}

export interface IUserList {
  GSI1PK: string;
  SK: string;
  isDeleted: boolean;
  PK: string;
  GSI1SK: string;
}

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