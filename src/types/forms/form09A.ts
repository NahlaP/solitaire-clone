import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

export type IForm09A = IBaseForm & {
  formFields: {
    rddManagerName: string;
    // landlordName: string;
    // landlordApprovalDate: string;
    // landlordApprovalStatus: string;
  };
};

export const Form09ASchema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      rddManagerName: zod.string().min(1, { message: 'RDD Manager Name is required' }),
      // landlordName: zod.string().min(1, { message: "Landlord Name is required" }),
      // landlordApprovalDate: zod.string().min(1, { message: "Landlord Approval Date is required" }),
      // landlordApprovalStatus: zod.string().min(1, { message: "Landlord Approval Status is required" }),
    }),
  })
);

export type Form09ASchemaType = zod.infer<typeof Form09ASchema>;
