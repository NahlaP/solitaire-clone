import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

// dont combine with 9A for now. need clarification on the fields
export type IForm09 = IBaseForm & {
  formFields: {
    checklist1: boolean;
    checklist2: boolean;
    checklist3: boolean;
    checklist4: boolean;
    checklist5: boolean;
    checklist6: boolean;
    checklist7: boolean;
    checklist8: boolean;
    checklist9: boolean;
    checklist10: boolean;
    checklist11: boolean;
    // rddRemarks?: string;
  };
};

export const Form09Schema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      checklist1: zod.boolean().optional(),
      checklist2: zod.boolean().optional(),
      checklist3: zod.boolean().optional(),
      checklist4: zod.boolean().optional(),
      checklist5: zod.boolean().optional(),
      checklist6: zod.boolean().optional(),
      checklist7: zod.boolean().optional(),
      checklist8: zod.boolean().optional(),
      checklist9: zod.boolean().optional(),
      checklist10: zod.boolean().optional(),
      checklist11: zod.boolean().optional(),
      // rddRemarks: zod.string().max(500, { message: 'Maximum 500 characters' }).optional(),
    }),
  })
);

export type Form09SchemaType = zod.infer<typeof Form09Schema>;
