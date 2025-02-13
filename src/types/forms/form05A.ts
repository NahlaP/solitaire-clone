import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm05A = IBaseForm & {
  fields: {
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
    checklist12: boolean;
    checklist13: boolean;
    checklist14: boolean;
    checklist15: boolean;
    checklist16: boolean;
    checklist17: boolean;
    checklist18: boolean;
    checklist19: boolean;
    checklist20: boolean;
    checklist21: boolean;
    rddComments: string;
    tarApprovalDate: string;
  };
}

export const Form05ASchema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    checklist1: zod.boolean(),
    checklist2: zod.boolean(),
    checklist3: zod.boolean(),
    checklist4: zod.boolean(),
    checklist5: zod.boolean(),
    checklist6: zod.boolean(),
    checklist7: zod.boolean(),
    checklist8: zod.boolean(),
    checklist9: zod.boolean(),
    checklist10: zod.boolean(),
    checklist11: zod.boolean(),
    checklist12: zod.boolean(),
    checklist13: zod.boolean(),
    checklist14: zod.boolean(),
    checklist15: zod.boolean(),
    checklist16: zod.boolean(),
    checklist17: zod.boolean(),
    checklist18: zod.boolean(),
    checklist19: zod.boolean(),
    checklist20: zod.boolean(),
    checklist21: zod.boolean(),
    rddComments: zod.string(),
    tarApprovalDate: zod.string(),
  })
}));

export type Form05ASchemaType = zod.infer<typeof Form05ASchema>;
