export type IRoles = "SMT" | "CAR" | "LEAD" | "DELIVERY" | "DESIGNER" | "TAR" | "LEASING"; 

export interface IUser {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  address: string;
  initials: string;
  role: "SMT" | "CAR" | "LEAD" | "DELIVERY" | "DESIGNER" | "TAR" | "LEASING"; // Enum-like roles
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  createdBy: string;
  updatedBy: string;
}