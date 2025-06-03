import { status } from 'nprogress';
import { z as zod } from 'zod';

export const FormBaseSchema = zod.object({
  SK: zod.string(),
  PK: zod.string(),
  entityType: zod.string(),
  version: zod.number(),
  currentVersion: zod.number(),
  formId: zod.string(),
  unitPK: zod.string(),
  unitDetails: zod.object({
    unitNumber: zod.string().min(1, { message: '' }),
    area: zod.number().min(1, { message: '' }),
    floor: zod.string().min(1, { message: '' }),
    zone: zod.string().min(1, { message: '' }),
  }),
  tenantPK: zod.string(),
  tenantDetails: zod.object({
    retailerGroup: zod.string(),
    parentCompany: zod.string(),
    shop: zod.string(),
    address: zod.string(),
  })
});

export interface UnitDetails {
  id?: number;
  unitNumber: string;
  area: number;
  floor: string;
  zone: string;
  category: string;
  subCategory: string;
}

export interface TenantDetails {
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

export interface MetaData {
  dateCreated: string;
  dateUpdated: string;
  createdBy: string;
  updatedBy: string;
}

export interface IBaseForm {
  // SK: string;
  // PK: string;
  // entityType: string;
  // version: number;
  // currentVersion: number;
  // formId: string;
  // unitPK: string;
  // unitDetails: {
  //   unitNumber: string;
  //   area: number;
  //   floor: string;
  //   zone: string;
  // };
  // tenantPK: string;
  // tenantDetails: {
  //   retailerGroup: string;
  //   parentCompany: string;
  //   shop: string;
  //   address: string;
  // };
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

export default interface IFormBase {
  pk: string;
  sk: string;
  form: string;
  version: number;
  development: string;
  parentCompany?: string;
  companyName: string;
  companyCode?: string;
  shopName: string;
  unitId: string;
  unitDetails: {
    sk: string;
    unitNumber: string;
    area: number;
    floor: string;
    zone: string;
  };
  deliveryId?: string;
  deliveryDetails: { sk: string; name: string; initials: string };
  designerId?: string;
  designerDetails: { sk: string; name: string; initials: string };
  leasingId: string;
  leasingDetails: { sk: string; name: string; initials: string };
  leasingAdminId: string;
  leasingAdminDetails: { sk: string; name: string; initials: string };
  categoryId: string;
  categoryDetails: {
    sk: string;
    name: string;
  };
  subCategoryId?: string;
  subCategoryDetails: {
    sk?: string;
    name?: string;
  };
  status: string;
  tarId?: string;
  notes?: string;
  fields?: object;
  meta: {
    dateCreated?: Date;
    dateUpdated?: Date;
    createdBy: string;
    updatedBy?: string;
    updatedFields?: string;
  };
  isDeleted: boolean;
}

export function SetFormDefaultValues<T extends IBaseForm>(form?: T) {
  return ({
    SK: form?.SK || '',
    PK: form?.PK || '',
    entityType: form?.entityType || '',
    version: form?.version || 0,
    currentVersion: form?.currentVersion || 0,
    formId: form?.formId,
    unitId: form?.unitId,
    tenantID: form?.tenantId || '',
    tenantDetails: {
      retailerGroup: form?.tenantDetails.retailerGroup || "",
      parentCompany: form?.tenantDetails.parentCompany || "",
      shop: form?.tenantDetails.shop || "",
      address: form?.tenantDetails.address || "",
      leasingContactName1: form?.tenantDetails.leasingContactName1 || "",
      leasingContactDesignation1: form?.tenantDetails.leasingContactDesignation1 || "", 
      leasingContactNumber1: form?.tenantDetails.leasingContactNumber1 || "", 
      leasingContactEmail1: form?.tenantDetails.leasingContactEmail1 || "",
      leasingContactName2: form?.tenantDetails.leasingContactName2 || "",
      leasingContactDesignation2: form?.tenantDetails.leasingContactDesignation2 || "",
      leasingContactNumber2: form?.tenantDetails.leasingContactNumber2 || "",
      leasingContactEmail2: form?.tenantDetails.leasingContactEmail2 || "",
      officeAddress: form?.tenantDetails.officeAddress || "",
      rddContactName: form?.tenantDetails.rddContactName || "",
      rddContactDesignation: form?.tenantDetails.rddContactDesignation || "",
      rddContactNumber: form?.tenantDetails.rddContactNumber || "",
      rddContactEmail: form?.tenantDetails.rddContactEmail || "",
    },
    unitDetails: form?.unitDetails || {
      unitNumber: '',
      area: 0,
      floor: '',
      zone: '',
    },
    metaData: {
      dateCreated: form?.metaData.dateCreated || '',
      dateUpdated: form?.metaData.dateUpdated || '',
      createdBy: form?.metaData.createdBy || '',
      updatedBy: form?.metaData.updatedBy || ''
    },
    rddId: form?.rddId || '',
    rddDetails: {
      userId: form?.rddDetails.userId || '',
      firstName: form?.rddDetails.firstName || '',
      lastName: form?.rddDetails.lastName || '',
      initials: form?.rddDetails.initials || '',
      address: form?.rddDetails.address || '',
      email: form?.rddDetails.email || '',
      phone: form?.rddDetails.phone || '',
      role: form?.rddDetails.role || '',
    },
    recordStatus: form?.recordStatus || '',
  })
}

export function SetBaseSchemaDefault(formType: string, noteContent: string, currentForm?: IFormBase) {
  return (
    {
      pk: currentForm?.pk || '',
      sk: currentForm?.sk || '',
      form: currentForm?.form || formType,
      version: currentForm?.version || 0,
      development: currentForm?.development || '',
      parentCompany: currentForm?.parentCompany || '',
      companyName: currentForm?.companyName || '',
      companyCode: currentForm?.companyCode || '',
      shopName: currentForm?.shopName || '',
      unitId: currentForm?.unitId || '',
      unitDetails: {
        sk: currentForm?.unitDetails.sk || '',
        unitNumber: currentForm?.unitDetails.unitNumber || '',
        area: currentForm?.unitDetails.area || 0,
        floor: currentForm?.unitDetails.floor || '',
        zone: currentForm?.unitDetails.zone || '',
      },
      deliveryId: currentForm?.deliveryId || '',
      deliveryDetails: {
        sk: currentForm?.deliveryDetails.sk || '',
        name: currentForm?.deliveryDetails.name || '',
        initials: currentForm?.deliveryDetails.initials || '',
      },
      designerId: currentForm?.designerId || '',
      designerDetails: {
        sk: currentForm?.designerDetails.sk || '',
        name: currentForm?.designerDetails.name || '',
        initials: currentForm?.designerDetails.initials || '',
      },
      leasingId: currentForm?.leasingId || '',
      leasingDetails: {
        sk: currentForm?.leasingDetails.sk || '',
        name: currentForm?.leasingDetails.name || '',
        initials: currentForm?.leasingDetails.initials || '',
      },
      leasingAdminId: currentForm?.leasingAdminId || '',
      leasingAdminDetails: {
        sk: currentForm?.leasingAdminDetails.sk || '',
        name: currentForm?.leasingAdminDetails.name || '',
        initials: currentForm?.leasingAdminDetails.initials || '',
      },
      categoryId: currentForm?.categoryId || '',
      categoryDetails: {
        sk: currentForm?.categoryDetails.sk || '',
        name: currentForm?.categoryDetails.name || '',
      },
      subCategoryId: currentForm?.subCategoryId || '',
      subCategoryDetails: {
        sk: currentForm?.subCategoryDetails.sk || '',
        name: currentForm?.subCategoryDetails.name || '',
      },
      status: currentForm?.status || 'Available',
      tarId: currentForm?.tarId || '',
      notes: currentForm?.notes || noteContent,
      fields: {},
      meta: {
        dateCreated: currentForm?.meta.dateCreated || new Date(),
        dateUpdated: currentForm?.meta.dateUpdated || null,
        createdBy: currentForm?.meta.createdBy || '1',
        updatedBy: currentForm?.meta.updatedBy || '',
        updatedFields: currentForm?.meta.updatedFields || '',
      },
      isDeleted: false,
    })
}

export function SetFormSchemaDefault(form?: any) {

  return (
    {
      pk: form?.pk || '',
      sk: form?.sk || '',
      form: form?.form || '',
      version: form?.version || 0,
      development: form?.development || '',
      parentCompany: form?.parentCompany || '',
      companyName: form?.companyName || '',
      companyCode: form?.companyCode || '',
      shopName: form?.shopName || '',
      unitId: form?.unitId || '',
      unitDetails: {
        sk: form?.unitDetails.sk || '',
        unitNumber: form?.unitDetails.unitNumber || '',
        area: form?.unitDetails.area || 0,
        floor: form?.unitDetails.floor || '',
        zone: form?.unitDetails.zone || '',
      },
      deliveryId: form?.deliveryId || '',
      deliveryDetails: {
        sk: form?.deliveryDetails.sk || '',
        name: form?.deliveryDetails.name || '',
        initials: form?.deliveryDetails.initials || '',
      },
      designerId: form?.designerId || '',
      designerDetails: {
        sk: form?.designerDetails.sk || '',
        name: form?.designerDetails.name || '',
        initials: form?.designerDetails.initials || '',
      },
      leasingId: form?.leasingId || '',
      leasingDetails: {
        sk: form?.leasingDetails.sk || '',
        name: form?.leasingDetails.name || '',
        initials: form?.leasingDetails.initials || '',
      },
      leasingAdminId: form?.leasingAdminId || '',
      leasingAdminDetails: {
        sk: form?.leasingAdminDetails.sk || '',
        name: form?.leasingAdminDetails.name || '',
        initials: form?.leasingAdminDetails.initials || '',
      },
      categoryId: form?.categoryId || '',
      categoryDetails: {
        sk: form?.categoryDetails.sk || '',
        name: form?.categoryDetails.name || '',
      },
      subCategoryId: form?.subCategoryId || '',
      subCategoryDetails: {
        sk: form?.subCategoryDetails.sk || '',
        name: form?.subCategoryDetails.name || '',
      },
      status: form?.status || 'Available',
      tarId: form?.tarId || '',
      notes: form?.notes || '',
      // fields: form?.fields || null,
      meta: {
        dateCreated: form?.meta.dateCreated || new Date(),
        dateUpdated: form?.meta.dateUpdated || null,
        createdBy: form?.meta.createdBy || '1',
        updatedBy: form?.meta.updatedBy || '',
        updatedFields: form?.meta.updatedFields || '',
      },
      isDeleted: false,
    })
}

export type IFormAttachment = {
  id: number;
  document: string;
  fileName?: string;
  fileId?: string;
  file: File | null;
};

export interface IForm {
  PK: string;
  SK: string;
  Form: string;
  Version: number;
  Development: string;
  ParentCompany?: string;
  CompanyName: string;
  CompanyCode?: string;
  ShopName: string;
  UnitId: string;
  UnitDetails: {
    SK: string;
    UnitNumber: string;
    Area: number;
    Floor: string;
    Zone: string;
  };
  DeliveryId?: string;
  DeliveryDetails: { SK: string; Name: string; Initials: string };
  DesignerId?: string;
  DesignerDetails: { SK: string; Name: string; Initials: string };
  LeasingId: string;
  LeasingDetails: { SK: string; Name: string; Initials: string };
  LeasingAdminId: string;
  LeasingAdminDetails: { SK: string; Name: string; Initials: string };
  CategoryId: string;
  CategoryDetails: {
    SK: string;
    Name: string;
  };
  SubCategoryId?: string;
  SubCategoryDetails: {
    SK?: string;
    Name?: string;
  };
  Status: string;
  TARId?: string;
  Notes?: string;
  Meta: {
    DateCreated?: Date;
    DateUpdated?: Date;
    CreatedBy: string;
    UpdatedBy?: string;
    UpdatedFields?: string;
  };
  IsDeleted: boolean;
}



export type IFormTableFilterValue = string | string[];


