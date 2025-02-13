import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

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

export const Form19Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    lateOpeningPenalty: zod.number(),
    otherAmount: zod.number(),
    total: zod.number(),
    tradeDate: zod.string(),
    tarApprovalDate: zod.string(),
    rddApprovalDate: zod.string(),
    facilitiesManagementName: zod.string(),
    facilitiesManagementApprovalDate: zod.string(),
    financeDepartmentName: zod.string(),
    financeDepartmentApprovalDate: zod.string(),
    leasingDepartmentName: zod.string(),
    leasingDepartmentApprovalDate: zod.string(),
    retailRelationshipName: zod.string(),
    retailRelationshipApprovalDate: zod.string(),
    generalManagerName: zod.string(),
    generalManagerApprovalDate: zod.string(),
    remarks: zod.string(),
  })
}));

export type Form19SchemaType = zod.infer<typeof Form19Schema>;

