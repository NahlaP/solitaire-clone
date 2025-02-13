import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';
import { ci } from '@fullcalendar/core/internal-common';


export interface ICivilDefenseDocument {
  id :string;
  name: string;
  link: string;
  status: string;
  dateSubmittedDate: string;
  dateApprovedDate: string;
}

export type IFormCivilDefense = IBaseForm & {
  fields: {
    civilDefenseDocuments: ICivilDefenseDocument[];
  };
}

export const FormCivilDefenseSchema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    civilDefenseDocuments: zod.array(zod.object({
      id: zod.string(),
      name: zod.string(),
      link: zod.string(),
      status: zod.string(),
      dateSubmittedDate: zod.string(),
      dateApprovedDate: zod.string()
    }))
  })
}));

export type Form02SchemaType = zod.infer<typeof FormCivilDefenseSchema>;