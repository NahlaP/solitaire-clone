import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm13A = IBaseForm & {
  fields: {
    scopeOfWork: string;
    warningChecklist1: boolean;
    warningChecklist2: boolean;
    violationChecklist1: boolean;
    violationChecklist2: boolean;
    violationChecklist3: boolean;
    violationChecklist4: boolean;
    violationChecklist5: boolean;
    violationChecklist6: boolean;
    violationChecklist7: boolean;
    ViolationChecklist8: boolean;
    violationChecklist9: boolean;
    violationChecklist10: boolean;
    violationChecklist11: boolean;
    violationChecklist12: boolean;
    violationChecklist13: boolean;
    violationChecklist14: boolean;
    violationChecklist15: boolean;
    violationChecklist16: boolean;
    violationChecklist17: boolean;
    violationChecklist18: boolean;
    penalty1: number;
    penalty2: number;
    penalty3: number;
    penalty4: number;
    penalty5: number;
    penalty6: number;
    penalty7: number;
    penalty8: number;
    penalty9: number;
    penalty10: number;
    penalty11: number;
    penalty12: number;
    penalty13: number;
    penalty14: number;
    penalty15: number;
    penalty16: number;
    penalty17: number;
    penalty18: number;
    firstWarningChecklist: boolean;
    secondWarningChecklist: boolean;
    finalWarningChecklist: boolean;
    penaltyChecklist: boolean;
    remarks: string;
    penaltyChecklist1: boolean;
    penaltyChecklist2: boolean;
    penaltyChecklist3: boolean;
    penaltyChecklist4: boolean;
    hseOfficer: string;
    hseOfficerConfirmationDate: string;
    hseManager: string;
    hseManagerConfirmationDate: string;
    concernedDepartment: string;
    concernedDepartmentConfirmationDate: string;
  };
}

export const Form13ASchema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    scopeOfWork: zod.string(),
    warningChecklist1: zod.boolean(),
    warningChecklist2: zod.boolean(),
    violationChecklist1: zod.boolean(),
    violationChecklist2: zod.boolean(),
    violationChecklist3: zod.boolean(),
    violationChecklist4: zod.boolean(),
    violationChecklist5: zod.boolean(),
    violationChecklist6: zod.boolean(),
    violationChecklist7: zod.boolean(),
    ViolationChecklist8: zod.boolean(),
    violationChecklist9: zod.boolean(),
    violationChecklist10: zod.boolean(),
    violationChecklist11: zod.boolean(),
    violationChecklist12: zod.boolean(),
    violationChecklist13: zod.boolean(),
    violationChecklist14: zod.boolean(),
    violationChecklist15: zod.boolean(),
    violationChecklist16: zod.boolean(),
    violationChecklist17: zod.boolean(),
    violationChecklist18: zod.boolean(),
    penalty1: zod.number(),
    penalty2: zod.number(),
    penalty3: zod.number(),
    penalty4: zod.number(),
    penalty5: zod.number(),
    penalty6: zod.number(),
    penalty7: zod.number(),
    penalty8: zod.number(),
    penalty9: zod.number(),
    penalty10: zod.number(),
    penalty11: zod.number(),
    penalty12: zod.number(),
    penalty13: zod.number(),
    penalty14: zod.number(),
    penalty15: zod.number(),
    penalty16: zod.number(),
    penalty17: zod.number(),
    penalty18: zod.number(),
    firstWarningChecklist: zod.boolean(),
    secondWarningChecklist: zod.boolean(),
    finalWarningChecklist: zod.boolean(),
    penaltyChecklist: zod.boolean(),
    remarks: zod.string(),
    penaltyChecklist1: zod.boolean(),
    penaltyChecklist2: zod.boolean(),
    penaltyChecklist3: zod.boolean(),
    penaltyChecklist4: zod.boolean(),
    hseOfficer: zod.string(),
    hseOfficerConfirmationDate: zod.string(),
    hseManager: zod.string(),
    hseManagerConfirmationDate: zod.string(),
    concernedDepartment: zod.string(),
    concernedDepartmentConfirmationDate: zod.string(),
  })
}));

export type Form13ASchemaType = zod.infer<typeof Form13ASchema>;
