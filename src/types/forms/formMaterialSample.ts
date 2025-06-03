import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

export const materialListItemSchema = zod.object({
  id: zod.string().optional(),
  materialName: zod.string(),
  itemDescription: zod.string(),
  photoReference: zod.union([
    zod.string(),
    zod.instanceof(File),
  ]),
  uploadDate: zod.string().optional(),
  status: zod.string(),
});

export type materialListItem = zod.infer<typeof materialListItemSchema>;

export type IMaterialSample = IBaseForm & {
  formFields: {
    materialList?: materialListItem[]
  }
}

export const MaterialSampleFormSchema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      materialList: zod.array(materialListItemSchema)
    })
  })
)

export type MaterialSampleFormSchemaType = zod.infer<typeof MaterialSampleFormSchema>;