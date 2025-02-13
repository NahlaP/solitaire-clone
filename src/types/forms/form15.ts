import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm15 = IBaseForm & {
  fields: {
    inspectionItems: archInspectionItem[] | null;
    remarksChecklist1: boolean;
    remarksChecklist2: boolean;
    tarAcknowledgementDate: string;
    rddAcknowledgementDate: string;
    othersComments: string;
  };
}

export type archInspectionItem = {
  id: number;
  snagDescription: string;
  status: string;
  completionDate: string;
  reinspectionDate: string;
}

export const Form15Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    inspectionItems: zod.array(
      zod.object({
        id: zod.number(),
        snagDescription: zod.string(),
        status: zod.string(),
        completionDate: zod.string(),
        reinspectionDate: zod.string(),
      })
    ),
    remarksChecklist1: zod.boolean(),
    remarksChecklist2: zod.boolean(),
    tarAcknowledgementDate: zod.string(),
    rddAcknowledgementDate: zod.string(),
    othersComments: zod.string(),
  })
}));

export type Form15SchemaType = zod.infer<typeof Form15Schema>;
