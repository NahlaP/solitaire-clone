import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IFormHGI = IBaseForm &  {
    fields: {
        photoReference: string;
        rddComments: string;
    };
}

export const FormHGISchema = FormBaseSchema.merge(  zod.object({
  fields: zod.object({
    photoReference: zod.string(),
    rddComments: zod.string(),
  })
}));

export type FormHGISchemaType = zod.infer<typeof FormHGISchema>;
