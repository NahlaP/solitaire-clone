export const UNITAPI = "/units" as const;

export interface IUnitList {
  categoryName: string; // e.g., "Retail"
  unitNumber: string; // e.g., "A102"
  zone: string; // e.g., "North Wing"
  designerLastName: string; // e.g., "Test"
  deliveryFirstName: string; // e.g., "patrick"
  mepLastName: string; // e.g., ""
  floor: string; // e.g., "1st Floor"
  "GSI-Admin-Units-PK": string; // e.g., "UNIT"
  subCategoryName: string; // e.g., "F&B"
  area: number; // e.g., 200
  designerFirstName: string; // e.g., "Another"
  SK: string; // e.g., "VERSION#1"
  mepFirstName: string; // e.g., ""
  PK: string; // e.g., "UNIT#1746104973838-d57bp1xm"
  "GSI-Admin-Units-SK": string; // e.g., "UNIT#UNIT#1746104973838-d57bp1xm#CATEGORY#CATEGORY#1744732096974-m3uq5za3#SUBCATEGORY#CATEGORY#1744732208453-u4i0xfz1"
}

export interface IUnit {
  unitId: string; // e.g., "UNIT#1744871414106-m73jol9w"
  unitNumber: string; // e.g., "1F_02"
  floor: string; // e.g., "1st floor"
  zone: string; // e.g., "Zone 2"
  area: number; // e.g., 217.75
  areaComment: string; // e.g., "Very Wide Area"
  categoryId: string; // e.g., "CATEGORY#1714587432102-f5g6h7j8k9"
  categoryName: string; // e.g., "F&B"
  subCategoryId: string; // e.g., "CATEGORY#1714587432103-a1b2c3d4e5"
  subCategoryName: string; // e.g., "Café"
  createdAt: string; // e.g., "2025-04-17T06:30:14.106Z"
  updatedAt: string; // e.g., "2025-04-17T06:30:14.106Z"
  createdBy: string; // e.g., "USER#admin@example.com"
  updatedBy: string; // e.g., "USER#admin@example.com"
  isDeleted: boolean; // e.g., false
  GSI1PK: string; // e.g., "UNIT"
  GSI1SK: string; // e.g., "NUMBER#1F_02#FLOOR#1st floor#ZONE#Zone 2"
  PK: string; // e.g., "UNIT#1744871414106-m73jol9w"
  SK: string; // e.g., "V0"
}

export interface IUnitForm {
  unitNumber: string; // e.g., "1F_02"
  floor: string; // e.g., "1st floor"
  zone: string; // e.g., "Zone 2"
  area: number; // e.g., 217.75
  categoryId: string; // e.g., "CATEGORY#1714587432102-f5g6h7j8k9"
  categoryName: string; // e.g., "F&B"
  subCategoryId: string; // e.g., "CATEGORY#1714587432103-a1b2c3d4e5"
  subCategoryName: string; // e.g., "Café"
  areaComment: string; // e.g., "Very Wide Area"
  userId: string; // e.g., "USER#admin@example.com"
}

export interface IUnitForm {
  estimatedTradeDate: string; // e.g., "2025-06-15T00:00:00.000Z"
  GSIUnitsPK: string; // e.g., "UNITS"
  companyName: string; // e.g., "Test Company"
  unitNumber: string; // e.g., "A101"
  SK: string; // e.g., "FORM#1#VERSION#1"
  zone: string; // e.g., "North Wing"
  GSIUnitsSK: string; // e.g., "1"
  PK: string; // e.g., "UNIT#1746013895587-wpn653py"
  shopName: string; // e.g., ""
  parentCompanyName: string; // e.g., "Parent Company"
  floor: string; // e.g., "1st Floor"
}

export function extractUnitData(input: string) {
  const parts = input.split('#');

  if (parts.length === 6) {
    return {
      number: parts[1], // e.g., "1F_02"
      floor: parts[3],  // e.g., "1st floor"
      zone: parts[5],   // e.g., "Zone 2"
    };
  } else {
    throw new Error('Invalid input format');
  }
}