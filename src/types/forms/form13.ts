import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

// needs clarification with form 13A
export type IForm13 = IBaseForm & {
  fields: {
    safetyEquipmentChecklist1: boolean;
    safetyEquipmentChecklist2: boolean;
    safetyEquipmentChecklist3: boolean;
    safetyEquipmentChecklist4: boolean;
    hoardingConditionChecklist1: boolean;
    hoardingConditionChecklist2: boolean;
    hoardingConditionChecklist3: boolean;
    hoardingConditionChecklist4: boolean;
    housekeepingChecklist1: boolean;
    housekeepingChecklist2: boolean;
    housekeepingChecklist3: boolean;
    damageToPropertyChecklist1: boolean;
    damageToPropertyChecklist2: boolean;
    damageToPropertyChecklist3: boolean;
    constructionDefectsChecklist1: boolean;
    constructionDefectsChecklist2: boolean;
    constructionDefectsChecklist3: boolean;
    unsafeEquipmentChecklist1: boolean;
    unsafeEquipmentChecklist2: boolean;
    unsafeEquipmentChecklist3: boolean;
    dangerousPractices: string;
    inspectionByName: string;
    remainingCorrectiveAction: string;
    inspectionDate: string;
    noticeIssuedByName: string;
    noticeDate: string;
    tarConfirmationDate: string;
  };
}

export const Form13Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    safetyEquipmentChecklist1: zod.boolean(),
    safetyEquipmentChecklist2: zod.boolean(),
    safetyEquipmentChecklist3: zod.boolean(),
    safetyEquipmentChecklist4: zod.boolean(),
    hoardingConditionChecklist1: zod.boolean(),
    hoardingConditionChecklist2: zod.boolean(),
    hoardingConditionChecklist3: zod.boolean(),
    hoardingConditionChecklist4: zod.boolean(),
    housekeepingChecklist1: zod.boolean(),
    housekeepingChecklist2: zod.boolean(),
    housekeepingChecklist3: zod.boolean(),
    damageToPropertyChecklist1: zod.boolean(),
    damageToPropertyChecklist2: zod.boolean(),
    damageToPropertyChecklist3: zod.boolean(),
    constructionDefectsChecklist1: zod.boolean(),
    constructionDefectsChecklist2: zod.boolean(),
    constructionDefectsChecklist3: zod.boolean(),
    unsafeEquipmentChecklist1: zod.boolean(),
    unsafeEquipmentChecklist2: zod.boolean(),
    unsafeEquipmentChecklist3: zod.boolean(),
    dangerousPractices: zod.string(),
    inspectionByName: zod.string(),
    remainingCorrectiveAction: zod.string(),
    inspectionDate: zod.string(),
    noticeIssuedByName: zod.string(),
    noticeDate: zod.string(),
    tarConfirmationDate: zod.string(),
  })
}));

export type Form13SchemaType = zod.infer<typeof Form13Schema>;
