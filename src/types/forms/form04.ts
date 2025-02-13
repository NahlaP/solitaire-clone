import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm04 = IBaseForm & {
  fields: {
    file: string;
    checklist1: boolean;
    checklist2: boolean;
    checklist3: boolean;
    checklist4: boolean;
    checklist5: boolean;
    checklist6: boolean;
    checklist7: boolean;
    checklist8: boolean;
    checklist9: boolean;
    others: string;
    checklist10: boolean;
    checklist11: boolean;
    checklist12: boolean;
    checklist13: boolean;
    checklist14: boolean;
    checklist15: boolean;
    checklist16: boolean;
    checklist17: boolean;
    checklist18: boolean;
    rddComments: string;
    tarApprovalDate: string;
  };
}

export const Form04Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    file: zod.string(),
    checklist1: zod.boolean(),
    checklist2: zod.boolean(),
    checklist3: zod.boolean(),
    checklist4: zod.boolean(),
    checklist5: zod.boolean(),
    checklist6: zod.boolean(),
    checklist7: zod.boolean(),
    checklist8: zod.boolean(),
    checklist9: zod.boolean(),
    others: zod.string(),
    checklist10: zod.boolean(),
    checklist11: zod.boolean(),
    checklist12: zod.boolean(),
    checklist13: zod.boolean(),
    checklist14: zod.boolean(),
    checklist15: zod.boolean(),
    checklist16: zod.boolean(),
    checklist17: zod.boolean(),
    checklist18: zod.boolean(),
    rddComments: zod.string(),
    tarApprovalDate: zod.string(),
  })
}));

export type Form04SchemaType = zod.infer<typeof Form04Schema>;
