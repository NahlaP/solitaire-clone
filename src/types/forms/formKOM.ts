import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IFormKOM = IBaseForm & {
  fields: {
    archKOMNotes: string;
    mepKOMNotes: string;
    archKOMDate: string;
    mepKOMDate: string;
    rddCreationDate: string;
    tarAcknowledgementDate: string;
  };
}

export const FormKOMSchema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    archKOMNotes: zod.string(),
    mepKOMNotes: zod.string(),
    tarKOMNotes: zod.string(),
    archKOMDate: zod.string(),
    mepKOMDate: zod.string(),
    tarKOMDate: zod.string(),
    rddCreationDate: zod.string(),
    tarAcknowledgementDate: zod.string(),
    // FORM 01A fields below.
    lodDocuments: zod.boolean(),
    archDocuments: zod.boolean(),
    mepDocuments: zod.boolean()
  })
}));

export type FormKOMSchemaType = zod.infer<typeof FormKOMSchema>;
