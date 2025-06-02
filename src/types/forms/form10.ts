import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

export type IForm10 = IBaseForm & {
  formFields: {
    checklist1?: boolean;
    checklist1status?: string;
    checklist1request?: string;
    checklist1inspection?: string;
    checklist2?: boolean;
    checklist2status?: string;
    checklist2request?: string;
    checklist2inspection?: string;
    checklist3?: boolean;
    checklist3status?: string;
    checklist3request?: string;
    checklist3inspection?: string;
    checklist4?: boolean;
    checklist4status?: string;
    checklist4request?: string;
    checklist4inspection?: string;
    checklist5?: boolean;
    checklist5status?: string;
    checklist5request?: string;
    checklist5inspection?: string;
    checklist6?: boolean;
    checklist6status?: string;
    checklist6request?: string;
    checklist6inspection?: string;
    checklist7?: boolean;
    checklist7status?: string;
    checklist7request?: string;
    checklist7inspection?: string;
    checklist8?: boolean;
    checklist8status?: string;
    checklist8request?: string;
    checklist8inspection?: string;
    checklist9?: boolean;
    checklist9status?: string;
    checklist9request?: string;
    checklist9inspection?: string;
    checklist10?: boolean;
    checklist10status?: string;
    checklist10request?: string;
    checklist10inspection?: string;
    checklist11?: boolean;
    checklist11status?: string;
    checklist11request?: string;
    checklist11inspection?: string;
    checklist12?: boolean;
    checklist12status?: string;
    checklist12request?: string;
    checklist12inspection?: string;
    checklist13?: boolean;
    checklist13status?: string;
    checklist13request?: string;
    checklist13inspection?: string;
    checklist14?: boolean;
    checklist14status?: string;
    checklist14request?: string;
    checklist14inspection?: string;
    checklist15?: boolean;
    checklist15status?: string;
    checklist15request?: string;
    checklist15inspection?: string;
    checklist16?: boolean;
    checklist16status?: string;
    checklist16request?: string;
    checklist16inspection?: string;
    others?: string;
    // tarApprovalDate?: string;
    // rddApprovalDate?: string;
    // landlordComments?: string;
    // landlordName?: string;
    // landlordApprovalDate?: string;
  };
}

export const Form10Schema = BaseFormSchema.merge(zod.object({
  formFields: zod.object({
    checklist1: zod.boolean().optional(),
    checklist1status: zod.string().optional(),
    checklist1request: zod.string().optional(),
    checklist1inspection: zod.string().optional(),
    checklist2: zod.boolean().optional(),
    checklist2status: zod.string().optional(),
    checklist2request: zod.string().optional(),
    checklist2inspection: zod.string().optional(),
    checklist3: zod.boolean().optional(),
    checklist3status: zod.string().optional(),
    checklist3request: zod.string().optional(),
    checklist3inspection: zod.string().optional(),
    checklist4: zod.boolean().optional(),
    checklist4status: zod.string().optional(),
    checklist4request: zod.string().optional(),
    checklist4inspection: zod.string().optional(),
    checklist5: zod.boolean().optional(),
    checklist5status: zod.string().optional(),
    checklist5request: zod.string().optional(),
    checklist5inspection: zod.string().optional(),
    checklist6: zod.boolean().optional(),
    checklist6status: zod.string().optional(),
    checklist6request: zod.string().optional(),
    checklist6inspection: zod.string().optional(),
    checklist7: zod.boolean().optional(),
    checklist7status: zod.string().optional(),
    checklist7request: zod.string().optional(),
    checklist7inspection: zod.string().optional(),
    checklist8: zod.boolean().optional(),
    checklist8status: zod.string().optional(),
    checklist8request: zod.string().optional(),
    checklist8inspection: zod.string().optional(),
    checklist9: zod.boolean().optional(),
    checklist9status: zod.string().optional(),
    checklist9request: zod.string().optional(),
    checklist9inspection: zod.string().optional(),
    checklist10: zod.boolean().optional(),
    checklist10status: zod.string().optional(),
    checklist10request: zod.string().optional(),
    checklist10inspection: zod.string().optional(),
    checklist11: zod.boolean().optional(),
    checklist11status: zod.string().optional(),
    checklist11request: zod.string().optional(),
    checklist11inspection: zod.string().optional(),
    checklist12: zod.boolean().optional(),
    checklist12status: zod.string().optional(),
    checklist12request: zod.string().optional(),
    checklist12inspection: zod.string().optional(),
    checklist13: zod.boolean().optional(),
    checklist13status: zod.string().optional(),
    checklist13request: zod.string().optional(),
    checklist13inspection: zod.string().optional(),
    checklist14: zod.boolean().optional(),
    checklist14status: zod.string().optional(),
    checklist14request: zod.string().optional(),
    checklist14inspection: zod.string().optional(),
    checklist15: zod.boolean().optional(),
    checklist15status: zod.string().optional(),
    checklist15request: zod.string().optional(),
    checklist15inspection: zod.string().optional(),
    checklist16: zod.boolean().optional(),
    checklist16status: zod.string().optional(),
    checklist16request: zod.string().optional(),
    checklist16inspection: zod.string().optional(),
    others: zod.string().optional(),
    // tarApprovalDate: zod.string().optional(),
    // rddApprovalDate: zod.string().optional(),
    // landlordComments: zod.string().optional(),
    // landlordName: zod.string().optional(),
    // landlordApprovalDate: zod.string().optional(),
  })
}));

export type Form10SchemaType = zod.infer<typeof Form10Schema>;
