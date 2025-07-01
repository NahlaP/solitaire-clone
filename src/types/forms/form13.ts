import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

// needs clarification with form 13A
export type IForm13 = IBaseForm & {
  formFields: {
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
    // section b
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
    notes?: string; // optional field for additional notes
  };
};

export const Form13Schema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      safetyEquipmentChecklist1: zod.boolean().optional(),
      safetyEquipmentChecklist2: zod.boolean().optional(),
      safetyEquipmentChecklist3: zod.boolean().optional(),
      safetyEquipmentChecklist4: zod.boolean().optional(),
      hoardingConditionChecklist1: zod.boolean().optional(),
      hoardingConditionChecklist2: zod.boolean().optional(),
      hoardingConditionChecklist3: zod.boolean().optional(),
      hoardingConditionChecklist4: zod.boolean().optional(),
      housekeepingChecklist1: zod.boolean().optional(),
      housekeepingChecklist2: zod.boolean().optional(),
      housekeepingChecklist3: zod.boolean().optional(),
      damageToPropertyChecklist1: zod.boolean().optional(),
      damageToPropertyChecklist2: zod.boolean().optional(),
      damageToPropertyChecklist3: zod.boolean().optional(),
      constructionDefectsChecklist1: zod.boolean().optional(),
      constructionDefectsChecklist2: zod.boolean().optional(),
      constructionDefectsChecklist3: zod.boolean().optional(),
      unsafeEquipmentChecklist1: zod.boolean().optional(),
      unsafeEquipmentChecklist2: zod.boolean().optional(),
      unsafeEquipmentChecklist3: zod.boolean().optional(),
      dangerousPractices: zod.string().optional(),
      inspectionByName: zod.string().optional(),
      remainingCorrectiveAction: zod.string().optional(),
      inspectionDate: zod.string().optional(),
      noticeIssuedByName: zod.string().optional(),
      noticeDate: zod.string().optional(),
      tarConfirmationDate: zod.string().optional(),
      // section b
      scopeOfWork: zod.string().optional(),
      warningChecklist1: zod.boolean().optional(),
      warningChecklist2: zod.boolean().optional(),
      violationChecklist1: zod.boolean().optional(),
      violationChecklist2: zod.boolean().optional(),
      violationChecklist3: zod.boolean().optional(),
      violationChecklist4: zod.boolean().optional(),
      violationChecklist5: zod.boolean().optional(),
      violationChecklist6: zod.boolean().optional(),
      violationChecklist7: zod.boolean().optional(),
      ViolationChecklist8: zod.boolean().optional(),
      violationChecklist9: zod.boolean().optional(),
      violationChecklist10: zod.boolean().optional(),
      violationChecklist11: zod.boolean().optional(),
      violationChecklist12: zod.boolean().optional(),
      violationChecklist13: zod.boolean().optional(),
      violationChecklist14: zod.boolean().optional(),
      violationChecklist15: zod.boolean().optional(),
      violationChecklist16: zod.boolean().optional(),
      violationChecklist17: zod.boolean().optional(),
      violationChecklist18: zod.boolean().optional(),
      penalty1: zod.number().optional(),
      penalty2: zod.number().optional(),
      penalty3: zod.number().optional(),
      penalty4: zod.number().optional(),
      penalty5: zod.number().optional(),
      penalty6: zod.number().optional(),
      penalty7: zod.number().optional(),
      penalty8: zod.number().optional(),
      penalty9: zod.number().optional(),
      penalty10: zod.number().optional(),
      penalty11: zod.number().optional(),
      penalty12: zod.number().optional(),
      penalty13: zod.number().optional(),
      penalty14: zod.number().optional(),
      penalty15: zod.number().optional(),
      penalty16: zod.number().optional(),
      penalty17: zod.number().optional(),
      penalty18: zod.number().optional(),
      firstWarningChecklist: zod.boolean().optional(),
      secondWarningChecklist: zod.boolean().optional(),
      finalWarningChecklist: zod.boolean().optional(),
      penaltyChecklist: zod.boolean().optional(),
      remarks: zod.string().optional(),
      penaltyChecklist1: zod.boolean().optional(),
      penaltyChecklist2: zod.boolean().optional(),
      penaltyChecklist3: zod.boolean().optional(),
      penaltyChecklist4: zod.boolean().optional(),
      hseOfficer: zod.string().optional(),
      hseOfficerConfirmationDate: zod.string().optional(),
      hseManager: zod.string().optional(),
      hseManagerConfirmationDate: zod.string().optional(),
      concernedDepartment: zod.string().optional(),
      concernedDepartmentConfirmationDate: zod.string().optional(),
      notes: zod.string().optional(),
    }),
  })
);

export type Form13SchemaType = zod.infer<typeof Form13Schema>;
