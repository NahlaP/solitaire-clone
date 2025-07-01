import { z as zod } from 'zod';

import { IBaseForm, BaseFormSchema } from '../base';
export type IForm04 = IBaseForm & {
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
  };
};

export const Form04Schema = BaseFormSchema.merge(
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
      others: zod.string().optional(),
      checklist10: zod.boolean().optional(),
      checklist11: zod.boolean().optional(),
      checklist12: zod.boolean().optional(),
      checklist13: zod.boolean().optional(),
      checklist14: zod.boolean().optional(),
      checklist15: zod.boolean().optional(),
      checklist16: zod.boolean().optional(),
      checklist17: zod.boolean().optional(),
      checklist18: zod.boolean().optional(),
    }),
  })
);

export type Form04SchemaType = zod.infer<typeof Form04Schema>;
