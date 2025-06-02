import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';


export type IForm16 = IBaseForm & {
  fields: {
    archFinalSnagList: archFinalSnagItem[] | null;
    rddDesignInspectionDate: string;
    tarAcknowledgementDate: string;
  };
}

export type photoReferenceModel = {
  id: number;
  photoItem: string;
}

export type archFinalSnagItem = {
  id: number;
  itemDescription: string;
  fileReference: photoReferenceModel[];
  status: string;
}

export const Form16ItemSchema = zod.object({
  id: zod.string().optional(),
  itemDescription: zod.string().min(1, 'Item description is required'),
  fileReference: zod.union([
    zod.string(),
    zod.instanceof(File)
  ]),
  status: zod.string().min(1, 'Status is required'),
});

export type Form16ItemType = zod.infer<typeof Form16ItemSchema>;

export const Form16Schema = BaseFormSchema.merge(zod.object({
  formFields: zod.object({
    archFinalSnagList: zod.array(
      Form16ItemSchema
    ),
    // rddDesignInspectionDate: zod.string(),
    // tarAcknowledgementDate: zod.string(),
  })
}));

export type Form16SchemaType = zod.infer<typeof Form16Schema>;
