export const COMPANYAPI = "/companies" as const;

export interface ICompanyList {
  SK: string; // e.g., "META"
  "GSI-Shared-PK": string; // e.g., "COMPANY"
  PK: string; // e.g., "COMPANY#1746469109641-7vlvryd0"
  "GSI-Shared-SK": string; // e.g., "TYPE#CHILD#COMPANY#1746469034941-58m3vr21#NAME#AF Global Trading Co"
  companyType: string; // e.g., "CHILD"
  extractedParentId?: string; // e.g., "COMPANY"
  extractedFormattedName: string; // e.g., "AF Global Trading Co"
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

export function extractCompanyData(input: string) {
  const parts = input.split('#');

  if (parts.length === 3) {
    // For strings like "NAME#test_orphan#ORPHAN" or "NAME#test_retailer#PARENT"
    return {
      name: parts[1],
      type: parts[2], // e.g., "ORPHAN" or "PARENT"
      parentId: null, // No parent ID for these cases
    };
  } else if (parts.length === 4) {
    // For strings like "NAME#test_company_v2#COMPANY#1744313819444-mdaq7tg5"
    return {
      name: parts[1],
      type: parts[2], // e.g., "COMPANY"
      parentId: "COMPANY#" + parts[3], // Parent ID
    };
  } else {
    throw new Error('Invalid input format');
  }
}