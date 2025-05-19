import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';


export type IFormHGP = IBaseForm &  {
  formFields: {
    conditions: string; 
  };
}

export const FormHGPSchema = BaseFormSchema.merge(  zod.object({
  formFields: zod.object({
    conditions: zod.string()
  })
}));

export type FormHGPSchemaType = zod.infer<typeof FormHGPSchema>;
