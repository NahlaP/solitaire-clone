import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';


export type IForm11 = IBaseForm & {
  formFields: {
    civilChecklist1: boolean;
    civilChecklist2: boolean;
    civilChecklist3: boolean;
    civilChecklist4: boolean;
    civilChecklist5: boolean;
    civilChecklist6: boolean;
    civilChecklist7: boolean;
    civilChecklist8: boolean;
    civilChecklist9: boolean;
    civilChecklist10: boolean;
    civilChecklist11: boolean;
    civilChecklist12: boolean;
    civilChecklist13: boolean;
    civilChecklist14: boolean;
    civilChecklist15: boolean;
    civilChecklist16: boolean;
    civilChecklist17: boolean;
    civilChecklist18: boolean;
    civilComments1: string;
    civilComments2: string;
    civilComments3: string;
    civilComments4: string;
    civilComments5: string;
    civilComments6: string;
    civilComments7: string;
    civilComments8: string;
    civilComments9: string;
    civilComments10: string;
    civilComments11: string;
    civilComments12: string;
    civilComments13: string;
    civilComments14: string;
    civilComments15: string;
    civilComments16: string;
    civilComments17: string;
    civilComments18: string;
    fireFightingSystemChecklist1: boolean;
    fireFightingSystemChecklist2: boolean;
    fireFightingSystemChecklist3: boolean;
    fireFightingSystemChecklist4: boolean;
    fireFightingSystemChecklist5: boolean;
    fireFightingSystemChecklist6: boolean;
    fireFightingSystemChecklist7: boolean;
    fireFightingSystemChecklist8: boolean;
    fireFightingSystemChecklist9: boolean;
    fireFightingSystemChecklist10: boolean;
    fireFightingSystemChecklist11: boolean;
    fireFightingSystemChecklist12: boolean;
    fireFightingSystemChecklist13: boolean;
    fireFightingSystemComments1: string;
    fireFightingSystemComments2: string;
    fireFightingSystemComments3: string;
    fireFightingSystemComments4: string;
    fireFightingSystemComments5: string;
    fireFightingSystemComments6: string;
    fireFightingSystemComments7: string;
    fireFightingSystemComments8: string;
    fireFightingSystemComments9: string;
    fireFightingSystemComments10: string;
    fireFightingSystemComments11: string;
    fireFightingSystemComments12: string;
    fireFightingSystemComments13: string;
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
    hvacChecklist15: boolean;
    hvacChecklist16: boolean;
    hvacChecklist17: boolean;
    hvacChecklist18: boolean;
    hvacChecklist19: boolean;
    hvacChecklist20: boolean;
    hvacChecklist21: boolean;
    hvacChecklist22: boolean;
    hvacChecklist23: boolean;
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
    hvacComments15: string;
    hvacComments16: string;
    hvacComments17: string;
    hvacComments18: string;
    hvacComments19: string;
    hvacComments20: string;
    hvacComments21: string;
    hvacComments22: string;
    hvacComments23: string;
    powerAndLightingChecklist1: boolean;
    powerAndLightingChecklist2: boolean;
    powerAndLightingChecklist3: boolean;
    powerAndLightingChecklist4: boolean;
    powerAndLightingChecklist5: boolean;
    powerAndLightingChecklist6: boolean;
    powerAndLightingChecklist7: boolean;
    powerAndLightingChecklist8: boolean;
    powerAndLightingChecklist9: boolean;
    powerAndLightingComments1: string;
    powerAndLightingComments2: string;
    powerAndLightingComments3: string;
    powerAndLightingComments4: string;
    powerAndLightingComments5: string;
    powerAndLightingComments6: string;
    powerAndLightingComments7: string;
    powerAndLightingComments8: string;
    powerAndLightingComments9: string;
  
  };
}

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
    powerAndLightingChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist5: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist6: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist7: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist8: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingChecklist9: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    powerAndLightingComments1: zod.string().optional(),
    powerAndLightingComments2: zod.string().optional(),
    powerAndLightingComments3: zod.string().optional(),
    powerAndLightingComments4: zod.string().optional(),
    powerAndLightingComments5: zod.string().optional(),
    powerAndLightingComments6: zod.string().optional(),
    powerAndLightingComments7: zod.string().optional(),
    powerAndLightingComments8: zod.string().optional(),
    powerAndLightingComments9: zod.string().optional(),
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
    waterSupplyChecklist1: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    waterSupplyChecklist2: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    waterSupplyChecklist3: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    waterSupplyChecklist4: zod.boolean().refine(val => val === true, { message: "This field must be checked."}),
    waterSupplyComments1: zod.string().optional(),
    waterSupplyComments2: zod.string().optional(),
    waterSupplyComments3: zod.string().optional(),
    waterSupplyComments4: zod.string().optional(),
    // rddComments: zod.string().optional(),
    // rddInspectionDate: zod.string().optional(),
    // tarAcknowledgementDate: zod.string().optional(),
  })
}));

export type Form11SchemaType = zod.infer<typeof Form11Schema>;
