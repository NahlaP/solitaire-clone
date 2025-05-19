import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm} from '../base';


export type IForm08 = IBaseForm & {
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
    fireSafetyChecklist1: boolean;
    fireSafetyChecklist2: boolean;
    fireSafetyChecklist3: boolean;
    fireSafetyChecklist4: boolean;
    fireSafetyChecklist5: boolean;
    fireSafetyChecklist6: boolean;
    fireSafetyChecklist7: boolean;
    fireSafetyChecklist8: boolean;
    fireSafetyChecklist9: boolean;
    fireSafetyChecklist10: boolean;
    fireSafetyComments1: string;
    fireSafetyComments2: string;
    fireSafetyComments3: string;
    fireSafetyComments4: string;
    fireSafetyComments5: string;
    fireSafetyComments6: string;
    fireSafetyComments7: string;
    fireSafetyComments8: string;
    fireSafetyComments9: string;
    fireSafetyComments10: string;
    mechanicalChecklist1: boolean;
    mechanicalChecklist2: boolean;
    mechanicalChecklist3: boolean;
    mechanicalChecklist4: boolean;
    mechanicalChecklist5: boolean;
    mechanicalChecklist6: boolean;
    mechanicalComments1: string;
    mechanicalComments2: string;
    mechanicalComments3: string;
    mechanicalComments4: string;
    mechanicalComments5: string;
    mechanicalComments6: string;
    electricalChecklist1: boolean;
    electricalChecklist2: boolean;
    electricalChecklist3: boolean;
    electricalChecklist4: boolean;
    electricalChecklist5: boolean;
    electricalComments1: string;
    electricalComments2: string;
    electricalComments3: string;
    electricalComments4: string;
    electricalComments5: string;
    plumbingChecklist1: boolean;
    plumbingChecklist2: boolean;
    plumbingChecklist3: boolean;
    plumbingChecklist4: boolean;
    plumbingChecklist5: boolean;
    plumbingChecklist6: boolean;
    plumbingChecklist7: boolean;
    plumbingComments1: string;
    plumbingComments2: string;
    plumbingComments3: string;
    plumbingComments4: string;
    plumbingComments5: string;
    plumbingComments6: string;
    plumbingComments7: string;
    othersChecklist1: boolean;
    othersChecklist2: boolean;
    othersChecklist3: boolean;
    othersComments1: string;
    othersComments2: string;
    othersComments3: string;
    // tarDesignation: string;
    // tarConfirmationDate: string;
    // rddDesignation: string;
    // rddConfirmationDate: string;
  };
}

export const Form08Schema = BaseFormSchema.merge(zod.object({
  formFields: zod.object({
    civilChecklist1: zod.boolean(),
    civilChecklist2: zod.boolean(),
    civilChecklist3: zod.boolean(),
    civilChecklist4: zod.boolean(),
    civilChecklist5: zod.boolean(),
    civilChecklist6: zod.boolean(),
    civilChecklist7: zod.boolean(),
    civilChecklist8: zod.boolean(),
    civilChecklist9: zod.boolean(),
    civilChecklist10: zod.boolean(),
    civilChecklist11: zod.boolean(),
    civilChecklist12: zod.boolean(),
    civilChecklist13: zod.boolean(),
    civilComments1: zod.string(),
    civilComments2: zod.string(),
    civilComments3: zod.string(),
    civilComments4: zod.string(),
    civilComments5: zod.string(),
    civilComments6: zod.string(),
    civilComments7: zod.string(),
    civilComments8: zod.string(),
    civilComments9: zod.string(),
    civilComments10: zod.string(),
    civilComments11: zod.string(),
    civilComments12: zod.string(),
    civilComments13: zod.string(),
    fireSafetyChecklist1: zod.boolean(),
    fireSafetyChecklist2: zod.boolean(),
    fireSafetyChecklist3: zod.boolean(),
    fireSafetyChecklist4: zod.boolean(),
    fireSafetyChecklist5: zod.boolean(),
    fireSafetyChecklist6: zod.boolean(),
    fireSafetyChecklist7: zod.boolean(),
    fireSafetyChecklist8: zod.boolean(),
    fireSafetyChecklist9: zod.boolean(),
    fireSafetyChecklist10: zod.boolean(),
    fireSafetyComments1: zod.string(),
    fireSafetyComments2: zod.string(),
    fireSafetyComments3: zod.string(),
    fireSafetyComments4: zod.string(),
    fireSafetyComments5: zod.string(),
    fireSafetyComments6: zod.string(),
    fireSafetyComments7: zod.string(),
    fireSafetyComments8: zod.string(),
    fireSafetyComments9: zod.string(),
    fireSafetyComments10: zod.string(),
    mechanicalChecklist1: zod.boolean(),
    mechanicalChecklist2: zod.boolean(),
    mechanicalChecklist3: zod.boolean(),
    mechanicalChecklist4: zod.boolean(),
    mechanicalChecklist5: zod.boolean(),
    mechanicalChecklist6: zod.boolean(),
    mechanicalComments1: zod.string(),
    mechanicalComments2: zod.string(),
    mechanicalComments3: zod.string(),
    mechanicalComments4: zod.string(),
    mechanicalComments5: zod.string(),
    mechanicalComments6: zod.string(),
    electricalChecklist1: zod.boolean(),
    electricalChecklist2: zod.boolean(),
    electricalChecklist3: zod.boolean(),
    electricalChecklist4: zod.boolean(),
    electricalChecklist5: zod.boolean(),
    electricalComments1: zod.string(),
    electricalComments2: zod.string(),
    electricalComments3: zod.string(),
    electricalComments4: zod.string(),
    electricalComments5: zod.string(),
    plumbingChecklist1: zod.boolean(),
    plumbingChecklist2: zod.boolean(),
    plumbingChecklist3: zod.boolean(),
    plumbingChecklist4: zod.boolean(),
    plumbingChecklist5: zod.boolean(),
    plumbingChecklist6: zod.boolean(),
    plumbingChecklist7: zod.boolean(),
    plumbingComments1: zod.string(),
    plumbingComments2: zod.string(),
    plumbingComments3: zod.string(),
    plumbingComments4: zod.string(),
    plumbingComments5: zod.string(),
    plumbingComments6: zod.string(),
    plumbingComments7: zod.string(),
    othersChecklist1: zod.boolean(),
    othersChecklist2: zod.boolean(),
    othersChecklist3: zod.boolean(),
    othersComments1: zod.string(),
    othersComments2: zod.string(),
    othersComments3: zod.string(),
    // tarDesignation: zod.string(),
    // tarConfirmationDate: zod.string(),
    // rddDesignation: zod.string(),
    // rddConfirmationDate: zod.string(),
  })
}));

export type Form08SchemaType = zod.infer<typeof Form08Schema>;
