import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm06 = IBaseForm & {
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
    rddComments: string;
    tarApprovalDate: string;
  };
}

export const Form06Schema = FormBaseSchema.merge(zod.object({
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
    checklist22: zod.boolean(),
    checklist23: zod.boolean(),
    checklist24: zod.boolean(),
    checklist25: zod.boolean(),
    checklist26: zod.boolean(),
    checklist27: zod.boolean(),
    checklist28: zod.boolean(),
    checklist29: zod.boolean(),
    checklist30: zod.boolean(),
    checklist31: zod.boolean(),
    checklist32: zod.boolean(),
    checklist33: zod.boolean(),
    checklist34: zod.boolean(),
    checklist35: zod.boolean(),
    checklist36: zod.boolean(),
    checklist37: zod.boolean(),
    checklist38: zod.boolean(),
    checklist39: zod.boolean(),
    checklist40: zod.boolean(),
    rddComments: zod.string(),
    tarApprovalDate: zod.string(),
  })
}));

export type Form06SchemaType = zod.infer<typeof Form06Schema>;
