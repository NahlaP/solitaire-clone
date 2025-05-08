import { string, z as zod } from 'zod';
import { BaseFormSchema, IBaseForm,  } from '../base';

export interface IMOM {
  id: string;
  subject: string;
  meetingDate: string;
  description: string;
}

export const MOMResolver = zod.object({
  id: zod.string(),
  subject: zod.string().min(1, "Needs a subject"),
  meetingDate: zod.string().min(1, "Required"),
  description: zod.string().min(1, "Required")
})

export type IFormKOM2 = IBaseForm & {
  formFields: {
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

export const FormKOM2Schema = BaseFormSchema.merge(zod.object({
  formFields: zod.object({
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
      id: zod.string(),
      subject: zod.string(),
      meetingDate: zod.string(),
      description: zod.string()
    })),
    tarAcknowledgementDate: zod.string(),
  })
}));

export type FormKOM2SchemaType = zod.infer<typeof FormKOM2Schema>;
