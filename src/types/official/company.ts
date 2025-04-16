export const COMPANYAPI = "/companies" as const;

export interface ICompanyList {
  GSI1PK: string; // e.g., "COMPANY"
  SK: string; // e.g., "META"
  isDeleted: boolean; // e.g., false
  PK: string; // e.g., "COMPANY#1744313926665-yen4r6ad"
  GSI1SK: string; // e.g., "NAME#test_company_v2#COMPANY#1744313819444-mdaq7tg5"
}

export interface ICompany {
  companyId: string; // e.g., "COMPANY#1744313926665-yen4r6ad"
  isOrphan: boolean; // e.g., false
  companyName: string; // e.g., "test company v2"
  createdAt: string; // e.g., "2025-04-10T19:38:46.665Z"
  isDeleted: boolean; // e.g., false
  updatedBy: string; // e.g., "USER#admin1314123"
  GSI1SK: string; // e.g., "NAME#test_company_v2#COMPANY#1744313819444-mdaq7tg5"
  createdBy: string; // e.g., "USER#admin1314123"
  GSI1PK: string; // e.g., "COMPANY"
  updatedAt: string; // e.g., "2025-04-10T19:45:58.936Z"
  formattedName: string; // e.g., "test_company_v2"
  SK: string; // e.g., "META"
  PK: string; // e.g., "COMPANY#1744313926665-yen4r6ad"
  isParentCompany: boolean; // e.g., false
  parentCompanyId: string; // e.g., "COMPANY#1744313819444-mdaq7tg5"
}

