import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

export type IForm15 = IBaseForm & {
  formFields: {
    inspectionItems: archInspectionItem[];
    // remarksChecklist1: boolean;
    // remarksChecklist2: boolean;
    // tarAcknowledgementDate: string;
    // rddAcknowledgementDate: string;
    // othersComments: string;
  };
};

export type archInspectionItem = {
  id?: string;
  snagDescription: string;
  status: string;
  completionDate: string;
  reinspectionDate: string;
};

export const Form15ItemSchema = zod.object({
  id: zod.string().optional(),
  snagDescription: zod.string(),
  status: zod.string(),
  completionDate: zod.string(),
  reinspectionDate: zod.string(),
});

export type Form15ItemType = zod.infer<typeof Form15ItemSchema>;

export const Form15Schema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      inspectionItems: zod
        .array(Form15ItemSchema)
        .min(1, 'At least one inspection item is required'),
      // remarksChecklist1: zod.boolean(),
      // remarksChecklist2: zod.boolean(),
      // tarAcknowledgementDate: zod.string(),
      // rddAcknowledgementDate: zod.string(),
      // othersComments: zod.string(),
    }),
  })
);

export type Form15SchemaType = zod.infer<typeof Form15Schema>;
