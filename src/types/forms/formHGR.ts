import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';
import { BaseFormSchema } from '../base';

export type IFormHGR = IBaseForm &  {
    fields: {
        photoReference: string;
        rddComments: string;
    };
}

export const FormHGRSchema = BaseFormSchema.merge(  zod.object({
  formFields: zod.object({
    comment: zod.string().optional(),
    // photoReference: zod.string(),
    // rddComments: zod.string(),
  })
}));

export type FormHGRSchemaType = zod.infer<typeof FormHGRSchema>;
