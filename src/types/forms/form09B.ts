import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm09B = IBaseForm & {
  fields: {
    photoReference: string;
    rddApprovalDate: string;
  };
}

export const Form09BSchema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    photoReference: zod.string(),
    rddApprovalDate: zod.string(),
  })
}));

export type Form09BSchemaType = zod.infer<typeof Form09BSchema>;
