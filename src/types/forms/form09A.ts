import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm09A = IBaseForm & {
  fields: {
    landlordName: string;
    landlordApprovalDate: string;
  };
}

export const Form09ASchema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    landlordName: zod.string(),
    landlordApprovalDate: zod.string(),
  })
}));

export type Form09ASchemaType = zod.infer<typeof Form09ASchema>;
