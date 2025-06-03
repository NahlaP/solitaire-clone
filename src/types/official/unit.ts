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

export interface IUnit {
  isDeleted: boolean; // e.g., false
  updatedBy: string; // e.g., "USER#70bc19dc-a0f1-705c-f62e-2fbc24822b3f"
  unitId: string; // e.g., "UNIT#1746173014607-vx9yf11x"
  designerId: string; // e.g., "USER#902c994c-3031-7034-f100-7d4c363a48ad"
  deliveryContact: string; // e.g., "1290348219321"
  createdBy: string; // e.g., "USER#70bc19dc-a0f1-705c-f62e-2fbc24822b3f"
  deliveryFirstName: string; // e.g., "tester"
  mepLastName: string; // e.g., ""
  areaComment: string; // e.g., ""
  "GSI-Admin-Units-PK": string; // e.g., "UNIT"
  designerInitials: string; // e.g., "DD"
  deliveryId: string; // e.g., "USER#601ca9fc-2061-7084-695d-ac382e731c91"
  deliveryInitials: string; // e.g., "TT"
  designerFirstName: string; // e.g., "Designer"
  "GSI-Shared-SK": string; // e.g., "LATEST"
  mepId: string; // e.g., ""
  mepInitials: string; // e.g., ""
  designerContact: string; // e.g., "123"
  deliveryLastName: string; // e.g., "tet"
  version: number; // e.g., 1
  unitNumber: string; // e.g., "321"
  createdAt: string; // e.g., "2025-05-02T08:03:34.607Z"
  zone: string; // e.g., "321"
  "GSI-Shared-PK": string; // e.g., "UNIT#321"
  designerLastName: string; // e.g., "Designer"
  floor: string; // e.g., "321"
  mepContact: string; // e.g., ""
  area: number; // e.g., 321
  designerEmail: string; // e.g., "designer@designer.com"
  updatedAt: string; // e.g., "2025-05-02T08:03:34.607Z"
  deliveryEmail: string; // e.g., "tester1@tester.com"
  mepFirstName: string; // e.g., ""
  PK: string; // e.g., "UNIT#1746173014607-vx9yf11x"
  "GSI-Admin-Units-SK": string; // e.g., "UNIT#UNIT#1746173014607-vx9yf11x"
  mepEmail: string; // e.g., ""
  SK: string; // e.g., "VERSION#1"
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