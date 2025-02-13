interface UnitDetails {
  unitNumber: string;
  area: number;
  floor: string;
  zone: string;
  category: string;
  subCategory: string;
}

interface TenantDetails {
  retailerGroup: string;
  parentCompany: string;
  shop: string;
  address: string;
  leasingContactName1: string;
  leasingContactDesignation1: string;
  leasingContactNumber1: string;
  leasingContactEmail1: string;
  leasingContactName2: string;
  leasingContactDesignation2: string;
  leasingContactNumber2: string;
  leasingContactEmail2: string;
  officeAddress: string;
  rddContactName: string;
  rddContactDesignation: string;
  rddContactNumber: string;
  rddContactEmail: string;
}

interface UserDetails {
  userId: string;
  firstName: string;
  lastName: string;
  initials: string;
  address: string;
  email: string;
  phone: string;
  role: string;
}

interface MetaData {
  dateCreated: string;
  dateUpdated: string;
  createdBy: string;
  updatedBy: string;
}

export interface Form {
  PK: string;
  SK: string;
  entityType: string;
  version: number;
  currentVersion: number;
  formId: string;
  unitId: string;
  unitDetails: UnitDetails;
  tenantId: string;
  tenantDetails: TenantDetails;
  rddId: string;
  rddDetails: UserDetails;
  designerId: string;
  designerDetails: UserDetails;
  leasingMgrId: string;
  leasingMgrDetails: UserDetails;
  leasingId: string;
  leasingDetails: UserDetails;
  fields: Record<string, any>;
  customFields: any;
  recordStatus: string;
  metaData: MetaData;
  updatedFields: string;
  reviewerComments: string;
  isDeleted: boolean;
}