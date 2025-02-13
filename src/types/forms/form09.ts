import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

// dont combine with 9A for now. need clarification on the fields
export type IForm09 = IBaseForm & {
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
    rddRemarks: string;
    rddComments: string;
    tarConfirmationDate: string;
    rddConfirmationDate: string;
  };
}

export const Form09Schema = FormBaseSchema.merge(zod.object({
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
    rddRemarks: zod.string(),
    rddComments: zod.string(),
    tarConfirmationDate: zod.string(),
    rddConfirmationDate: zod.string(),
  })
}));

export type Form09SchemaType = zod.infer<typeof Form09Schema>;
