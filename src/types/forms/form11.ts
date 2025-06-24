import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

export type IForm11 = IBaseForm & {
  formFields: {
    generalChecklist1: boolean;
    generalChecklist2: boolean;
    generalChecklist3: boolean;
    generalChecklist4: boolean;
    generalChecklist5: boolean;
    generalComments1: string;
    generalComments2: string;
    generalComments3: string;
    generalComments4: string;
    generalComments5: string;
    powerAndLightingChecklist1: boolean;
    powerAndLightingChecklist2: boolean;
    powerAndLightingChecklist3: boolean;
    powerAndLightingChecklist4: boolean;
    powerAndLightingChecklist5: boolean;
    powerAndLightingChecklist6: boolean;
    powerAndLightingChecklist7: boolean;
    powerAndLightingChecklist8: boolean;
    powerAndLightingChecklist9: boolean;
    powerAndLightingChecklist10: boolean;
    powerAndLightingChecklist11: boolean;
    powerAndLightingChecklist12: boolean;
    powerAndLightingChecklist13: boolean;
    powerAndLightingChecklist14: boolean;
    powerAndLightingChecklist15: boolean;
    powerAndLightingComments1: string;
    powerAndLightingComments2: string;
    powerAndLightingComments3: string;
    powerAndLightingComments4: string;
    powerAndLightingComments5: string;
    powerAndLightingComments6: string;
    powerAndLightingComments7: string;
    powerAndLightingComments8: string;
    powerAndLightingComments9: string;
    powerAndLightingComments10: string;
    powerAndLightingComments11: string;
    powerAndLightingComments12: string;
    powerAndLightingComments13: string;
    powerAndLightingComments14: string;
    powerAndLightingComments15: string;
    fireAlarmChecklist1: boolean;
    fireAlarmChecklist2: boolean;
    fireAlarmChecklist3: boolean;
    fireAlarmChecklist4: boolean;
    fireAlarmChecklist5: boolean;
    fireAlarmChecklist6: boolean;
    fireAlarmChecklist7: boolean;
    fireAlarmChecklist8: boolean;
    fireAlarmChecklist9: boolean;
    fireAlarmChecklist10: boolean;
    fireAlarmChecklist11: boolean;
    fireAlarmChecklist12: boolean;
    fireAlarmChecklist13: boolean;
    fireAlarmComments1: string;
    fireAlarmComments2: string;
    fireAlarmComments3: string;
    fireAlarmComments4: string;
    fireAlarmComments5: string;
    fireAlarmComments6: string;
    fireAlarmComments7: string;
    fireAlarmComments8: string;
    fireAlarmComments9: string;
    fireAlarmComments10: string;
    fireAlarmComments11: string;
    fireAlarmComments12: string;
    fireAlarmComments13: string;
    communicationsChecklist1: boolean;
    communicationsChecklist2: boolean;
    communicationsChecklist3: boolean;
    communicationsChecklist4: boolean;
    communicationsChecklist5: boolean;
    communicationsChecklist6: boolean;
    communicationsComments1: string;
    communicationsComments2: string;
    communicationsComments3: string;
    communicationsComments4: string;
    communicationsComments5: string;
    communicationsComments6: string;
    fireFightingSystemChecklist1: boolean;
    fireFightingSystemChecklist2: boolean;
    fireFightingSystemChecklist3: boolean;
    fireFightingSystemChecklist4: boolean;
    fireFightingSystemChecklist5: boolean;
    fireFightingSystemComments1: string;
    fireFightingSystemComments2: string;
    fireFightingSystemComments3: string;
    fireFightingSystemComments4: string;
    fireFightingSystemComments5: string;
    hvacChecklist1: boolean;
    hvacChecklist2: boolean;
    hvacChecklist3: boolean;
    hvacChecklist4: boolean;
    hvacChecklist5: boolean;
    hvacChecklist6: boolean;
    hvacChecklist7: boolean;
    hvacChecklist8: boolean;
    hvacChecklist9: boolean;
    hvacChecklist10: boolean;
    hvacChecklist11: boolean;
    hvacChecklist12: boolean;
    hvacChecklist13: boolean;
    hvacChecklist14: boolean;
    hvacComments1: string;
    hvacComments2: string;
    hvacComments3: string;
    hvacComments4: string;
    hvacComments5: string;
    hvacComments6: string;
    hvacComments7: string;
    hvacComments8: string;
    hvacComments9: string;
    hvacComments10: string;
    hvacComments11: string;
    hvacComments12: string;
    hvacComments13: string;
    hvacComments14: string;
    waterSupplyChecklist1: boolean;
    waterSupplyChecklist2: boolean;
    waterSupplyChecklist3: boolean;
    waterSupplyChecklist4: boolean;
    waterSupplyComments1: string;
    waterSupplyComments2: string;
    waterSupplyComments3: string;
    waterSupplyComments4: string;
    testingCertificatesChecklist1: boolean;
    testingCertificatesChecklist2: boolean;
    testingCertificatesChecklist3: boolean;
    testingCertificatesChecklist4: boolean;
    testingCertificatesChecklist5: boolean;
    testingCertificatesComments1: string;
    testingCertificatesComments2: string;
    testingCertificatesComments3: string;
    testingCertificatesComments4: string;
    testingCertificatesComments5: string;
  };
};

// prettier-ignore
export const Form11Schema = BaseFormSchema.merge(zod.object({
  formFields: zod.object({
    generalChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    generalChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    generalChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    generalChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    generalChecklist5: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    generalComments1: zod.string().optional(),
    generalComments2: zod.string().optional(),
    generalComments3: zod.string().optional(),
    generalComments4: zod.string().optional(),
    generalComments5: zod.string().optional(),
    powerAndLightingChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist5: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist6: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist7: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist8: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist9: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist10: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist11: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist12: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist13: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist14: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist15: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingComments1: zod.string().optional(),
    powerAndLightingComments2: zod.string().optional(),
    powerAndLightingComments3: zod.string().optional(),
    powerAndLightingComments4: zod.string().optional(),
    powerAndLightingComments5: zod.string().optional(),
    powerAndLightingComments6: zod.string().optional(),
    powerAndLightingComments7: zod.string().optional(),
    powerAndLightingComments8: zod.string().optional(),
    powerAndLightingComments9: zod.string().optional(),
    powerAndLightingComments10: zod.string().optional(),
    powerAndLightingComments11: zod.string().optional(),
    powerAndLightingComments12: zod.string().optional(),
    powerAndLightingComments13: zod.string().optional(),
    powerAndLightingComments14: zod.string().optional(),
    powerAndLightingComments15: zod.string().optional(),
    fireAlarmChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist5: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist6: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist7: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist8: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist9: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist10: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist11: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist12: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmChecklist13: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireAlarmComments1: zod.string().optional(),
    fireAlarmComments2: zod.string().optional(),
    fireAlarmComments3: zod.string().optional(),  
    fireAlarmComments4: zod.string().optional(),
    fireAlarmComments5: zod.string().optional(),
    fireAlarmComments6: zod.string().optional(),
    fireAlarmComments7: zod.string().optional(),
    fireAlarmComments8: zod.string().optional(),
    fireAlarmComments9: zod.string().optional(),
    fireAlarmComments10: zod.string().optional(),
    fireAlarmComments11: zod.string().optional(),
    fireAlarmComments12: zod.string().optional(),
    fireAlarmComments13: zod.string().optional(),
    communicationsChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    communicationsChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    communicationsChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    communicationsChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    communicationsChecklist5: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    communicationsChecklist6: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    communicationsComments1: zod.string().optional(),
    communicationsComments2: zod.string().optional(),
    communicationsComments3: zod.string().optional(),
    communicationsComments4: zod.string().optional(),
    communicationsComments5: zod.string().optional(),
    communicationsComments6: zod.string().optional(),
    fireFightingSystemChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireFightingSystemChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireFightingSystemChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireFightingSystemChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireFightingSystemChecklist5: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    fireFightingSystemComments1: zod.string().optional(),
    fireFightingSystemComments2: zod.string().optional(),
    fireFightingSystemComments3: zod.string().optional(),
    fireFightingSystemComments4: zod.string().optional(),
    fireFightingSystemComments5: zod.string().optional(),
    hvacChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist5: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist6: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist7: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist8: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist9: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist10: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist11: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist12: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist13: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacChecklist14: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    hvacComments1: zod.string().optional(),
    hvacComments2: zod.string().optional(),
    hvacComments3: zod.string().optional(),
    hvacComments4: zod.string().optional(),
    hvacComments5: zod.string().optional(),
    hvacComments6: zod.string().optional(),
    hvacComments7: zod.string().optional(),
    hvacComments8: zod.string().optional(),
    hvacComments9: zod.string().optional(),
    hvacComments10: zod.string().optional(),
    hvacComments11: zod.string().optional(),
    hvacComments12: zod.string().optional(),
    hvacComments13: zod.string().optional(),
    hvacComments14: zod.string().optional(),
    waterSupplyChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    waterSupplyChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    waterSupplyChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    waterSupplyChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    waterSupplyComments1: zod.string().optional(),
    waterSupplyComments2: zod.string().optional(),
    waterSupplyComments3: zod.string().optional(),
    waterSupplyComments4: zod.string().optional(),
    testingCertificatesChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    testingCertificatesChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    testingCertificatesChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    testingCertificatesChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    testingCertificatesChecklist5: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    testingCertificatesComments1: zod.string().optional(),
    testingCertificatesComments2: zod.string().optional(),
    testingCertificatesComments3: zod.string().optional(),
    testingCertificatesComments4: zod.string().optional(),
    testingCertificatesComments5: zod.string().optional(),
    // rddComments: zod.string().optional(),
    // rddInspectionDate: zod.string().optional(),
    // tarAcknowledgementDate: zod.string().optional(),
  })
}));

export type Form11SchemaType = zod.infer<typeof Form11Schema>;
