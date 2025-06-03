import { status } from 'nprogress';
import { z as zod } from 'zod';
import { BaseFormSchema } from '../base';


export type ITenantMerchandise = {
    fields: {
        merchandiseList: merchandiseListItem[] | null;
        rddDesignInspectionDate: string;
        tarAcknowledgementDate: string;
      };
}

export type merchandiseListItem = {
    id: number;
    merchandiseName: string;
    merchandiseDescription: string;
    photoReference: string;
    status: string;
  }

export const TenantMerchandiseItemSchema = zod.object({
  id: zod.string().optional(),
  merchandiseName: zod.string().min(1, 'Merchandise name is required'),
  merchandiseDescription: zod.string().min(1, 'Merchandise description is required'),
  fileReference: zod.union([
    zod.string(),
    zod.instanceof(File),
  ]),
  status: zod.string().min(1, 'Status is required'),
});

export type TenantMerchandiseItem = zod.infer<typeof TenantMerchandiseItemSchema>;

export const TenantMerchandiseSchema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      merchandiseList: zod.array(TenantMerchandiseItemSchema).optional(),
    })
  })
);

export type TenantMerchandiseSchemaType = zod.infer<typeof TenantMerchandiseSchema>;