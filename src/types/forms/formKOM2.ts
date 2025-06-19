import { string, z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

export interface IMOM {
  id: string;
  subject: string;
  meetingDate: string;
  description: string;
}

export const MOMResolver = zod.object({
  id: zod.string(),
  subject: zod.string().min(1, 'Needs a subject'),
  meetingDate: zod.string().min(1, 'Required'),
  description: zod.string().min(1, 'Required'),
});

export type IFormKOM2 = IBaseForm & {
  formFields: {
    archLodFile: string | File;
    mepLodFile: string | File;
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
    };
    meetingList: Array<IMOM>;
    tarAcknowledgementDate?: string;
    tarName?: string;
    tarSignature?: string;
    KOMDate: string;
  };
};

export const FormKOM2Schema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      archLodFile: zod.union([zod.string(), zod.instanceof(File)]),
      mepLodFile: zod.union([zod.string(), zod.instanceof(File)]),
      checklist: zod.object({
        archTenantManual: zod.boolean().optional(),
        mepMatrix: zod.boolean().optional(),
        archLOD: zod.boolean().optional(),
        mepTenanManual: zod.boolean().optional(),
        mepLOD: zod.boolean().optional(),
        archMepRequirements: zod.boolean().optional(),
        logisticsManual: zod.boolean().optional(),
        komDate: zod.string().optional(),
      }),
      meetingList: zod.array(
        zod.object({
          id: zod.string(),
          subject: zod.string(),
          meetingDate: zod.string(),
          description: zod.string(),
        })
      ),
      tarAcknowledgementDate: zod.string().optional(),
      tarName: zod.string().optional(),
      KOMDate: zod.string(),
      tarSignature: zod.string().optional(),
    }),
  })
);

export type FormKOM2SchemaType = zod.infer<typeof FormKOM2Schema>;
