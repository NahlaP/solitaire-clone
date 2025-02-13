import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm16 = IBaseForm & {
  fields: {
    archFinalSnagList: archFinalSnagItem[] | null;
    rddDesignInspectionDate: string;
    tarAcknowledgementDate: string;
  };
}

export type archFinalSnagItem = {
  id: number;
  itemDescription: string;
  photoReference: string;
  status: string;
}

export const Form16Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    archFinalSnagList: zod.array(zod.object({
      id: zod.number(),
      itemDescription: zod.string(),
      photoReference: zod.string(),
      status: zod.string(),
    })
    ),
    rddDesignInspectionDate: zod.string(),
    tarAcknowledgementDate: zod.string(),
  })
}));

export type Form16SchemaType = zod.infer<typeof Form16Schema>;
