import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

export type IFormCivilDefenseNOC = IBaseForm & {
  formFields: {
    comments: string;
  };
};

export const FormCivilDefenseNOCSchema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      comments: zod.string().optional(),
    }),
  })
);

export type FormCivilDefenseNOCSchemaType = zod.infer<typeof FormCivilDefenseNOCSchema>;
