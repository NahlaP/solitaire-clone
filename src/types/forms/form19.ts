import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';
import { BaseFormSchema } from '../base';

// might need attachments for proof of payment
export type IForm19 = IBaseForm & {
  fields: {
    lateOpeningPenalty?: number;
    otherAmount?: number;
    total?: number;
    tradeDate?: string;
    tarApprovalDate?: string;
    rddApprovalDate?: string;
    facilitiesManagementName?: string;
    facilitiesManagementApprovalDate?: string;
    financeDepartmentName?: string;
    financeDepartmentApprovalDate?: string;
    leasingDepartmentName?: string;
    leasingDepartmentApprovalDate?: string;
    retailRelationshipName?: string;
    retailRelationshipApprovalDate?: string;
    generalManagerName?: string;
    generalManagerApprovalDate?: string;
    remarks?: string;
  };
}

export const Form19Schema = BaseFormSchema.merge(zod.object({
  formFields: zod.object({
    lateOpeningPenalty: zod.number(),
    otherAmount: zod.number(),
    total: zod.number(),
    // tradeDate: zod.string().min(1, "Field is required"),
    tarApprovalDate: zod.string().min(1, "Field is required"),
    rddApprovalDate: zod.string().min(1, "Field is required"),
    facilitiesManagementName: zod.string().min(1, "Field is required"),
    facilitiesManagementApprovalDate: zod.string().min(1, "Field is required"),
    financeDepartmentName: zod.string().min(1, "Field is required"),
    financeDepartmentApprovalDate: zod.string().min(1, "Field is required"),
    leasingDepartmentName: zod.string().min(1, "Field is required"),
    leasingDepartmentApprovalDate: zod.string().min(1, "Field is required"),
    retailRelationshipName: zod.string().min(1, "Field is required"),
    retailRelationshipApprovalDate: zod.string().min(1, "Field is required"),
    // generalManagerName: zod.string().min(1, "Field is required"),
    // generalManagerApprovalDate: zod.string().min(1, "Field is required"),
    // remarks: zod.string().min(1, "Field is required"),
    // LANDLOARD APPROVAL
    retailStatus: zod.string().min(1, "Field is required"),
    leasingDepartmentStatus: zod.string().min(1, "Field is required"),
    financeDepartmentStatus: zod.string().min(1, "Field is required"),
    facilitiesManagementStatus: zod.string().min(1, "Field is required"),

    rddName: zod.string().min(1, "Field is required"),
    rddStatus: zod.string().min(1, "Field is required"),

    tarName: zod.string().min(1, "Field is required"),
    tarStatus: zod.string().min(1, "Field is required"),
  })
}));

export type Form19SchemaType = zod.infer<typeof Form19Schema>;

