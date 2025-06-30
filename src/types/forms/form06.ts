import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

export type IForm06 = IBaseForm & {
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
    checklist22: boolean;
    checklist23: boolean;
    checklist24: boolean;
    checklist25: boolean;
    checklist26: boolean;
    checklist27: boolean;
    checklist28: boolean;
    checklist29: boolean;
    checklist30: boolean;
    checklist31: boolean;
    checklist32: boolean;
    checklist33: boolean;
    checklist34: boolean;
    checklist35: boolean;
    checklist36: boolean;
    checklist37: boolean;
    checklist38: boolean;
    checklist39: boolean;
    checklist40: boolean;
  };
};

export const Form06Schema = BaseFormSchema.merge(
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
      checklist12: zod.boolean().optional(),
      checklist13: zod.boolean().optional(),
      checklist14: zod.boolean().optional(),
      checklist15: zod.boolean().optional(),
      checklist16: zod.boolean().optional(),
      checklist17: zod.boolean().optional(),
      checklist18: zod.boolean().optional(),
      checklist19: zod.boolean().optional(),
      checklist20: zod.boolean().optional(),
      checklist21: zod.boolean().optional(),
      checklist22: zod.boolean().optional(),
      checklist23: zod.boolean().optional(),
      checklist24: zod.boolean().optional(),
      checklist25: zod.boolean().optional(),
      checklist26: zod.boolean().optional(),
      checklist27: zod.boolean().optional(),
      checklist28: zod.boolean().optional(),
      checklist29: zod.boolean().optional(),
      checklist30: zod.boolean().optional(),
      checklist31: zod.boolean().optional(),
      checklist32: zod.boolean().optional(),
      checklist33: zod.boolean().optional(),
      checklist34: zod.boolean().optional(),
      checklist35: zod.boolean().optional(),
      checklist36: zod.boolean().optional(),
      checklist37: zod.boolean().optional(),
      checklist38: zod.boolean().optional(),
      checklist39: zod.boolean().optional(),
      checklist40: zod.boolean().optional(),
    }),
  })
);

export type Form06SchemaType = zod.infer<typeof Form06Schema>;
