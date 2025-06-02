import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';


export type IFormHGI = IBaseForm &  {
  formFields: {
    comment: string;
  };
}

export const FormHGISchema = BaseFormSchema.merge(  zod.object({
  formFields: zod.object({
    comment: zod.string().optional(),
  })
}));

export type FormHGISchemaType = zod.infer<typeof FormHGISchema>;
