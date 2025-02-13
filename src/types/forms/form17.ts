import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm17 = IBaseForm & {
  fields: {
    snagItems: MEPSnagItem[] | null;
    rddDesignInspectionDate: string;
    tarAcknowledgementDate: string;
  };
}

export type MEPSnagItem = {
  id: number;
  itemDescription: string;
  photoReference: string;
  status: string;
}

export const Form17Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    MEPSnagItem: zod.array(
      zod.object({
        id: zod.string(),
        itemDescription: zod.string(),
        photoReference: zod.string(),
        status: zod.string(),
      })
    ),
    rddDesignInspectionDate: zod.string(),
    tarAcknowledgementDate: zod.string(),
  })
}));

export type Form17SchemaType = zod.infer<typeof Form17Schema>;
