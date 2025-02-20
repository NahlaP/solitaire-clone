import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export interface IMOM {
  id: number;
  subject: string;
  meetingDate: string;
}

export type IFormKOM2 = IBaseForm & {
  fields: {
    checklist: {
      milestoneDocument: boolean;
      archTenantManual: boolean;
      mepMatrix: boolean;
      archLOD: boolean;
      mepTenanManual: boolean;
      mepLOD: boolean;
      rddProccessForm: boolean;
      archMepRequirements: boolean;
      logisticsManual: boolean;
      komDate: string;
    },
    meetingList: Array<IMOM>;
    tarAcknowledgementDate: string;
  };
}

export const FormKOM2Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    checklist: zod.object({
      milestoneDocument: zod.boolean(),
      archTenantManual: zod.boolean(),
      mepMatrix: zod.boolean(),
      archLOD: zod.boolean(),
      mepTenanManual: zod.boolean(),
      mepLOD: zod.boolean(),
      rddProccessForm: zod.boolean(),
      archMepRequirements: zod.boolean(),
      logisticsManual: zod.boolean(),
      komDate: zod.string(),
    }),
    meetingList: zod.array(zod.object({
      id: zod.number(),
      subject: zod.string(),
      meetingDate: zod.string(),
    })),
    tarAcknowledgementDate: zod.string(),
  })
}));

export type FormKOM2SchemaType = zod.infer<typeof FormKOM2Schema>;
