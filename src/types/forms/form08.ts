import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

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
};

const mustBeTrue = zod.boolean().refine((value) => value === true, {
  message: 'This field must be checked',
});

export const Form08Schema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      civilChecklist1: zod.boolean().optional(),
      civilChecklist2: zod.boolean().optional(),
      civilChecklist3: zod.boolean().optional(),
      civilChecklist4: zod.boolean().optional(),
      civilChecklist5: zod.boolean().optional(),
      civilChecklist6: zod.boolean().optional(),
      civilChecklist7: zod.boolean().optional(),
      civilChecklist8: zod.boolean().optional(),
      civilChecklist9: zod.boolean().optional(),
      civilChecklist10: zod.boolean().optional(),
      civilChecklist11: zod.boolean().optional(),
      civilChecklist12: zod.boolean().optional(),
      civilChecklist13: zod.boolean().optional(),
      civilComments1: zod.string().optional(),
      civilComments2: zod.string().optional(),
      civilComments3: zod.string().optional(),
      civilComments4: zod.string().optional(),
      civilComments5: zod.string().optional(),
      civilComments6: zod.string().optional(),
      civilComments7: zod.string().optional(),
      civilComments8: zod.string().optional(),
      civilComments9: zod.string().optional(),
      civilComments10: zod.string().optional(),
      civilComments11: zod.string().optional(),
      civilComments12: zod.string().optional(),
      civilComments13: zod.string().optional(),
      fireSafetyChecklist1: zod.boolean().optional(),
      fireSafetyChecklist2: zod.boolean().optional(),
      fireSafetyChecklist3: zod.boolean().optional(),
      fireSafetyChecklist4: zod.boolean().optional(),
      fireSafetyChecklist5: zod.boolean().optional(),
      fireSafetyChecklist6: zod.boolean().optional(),
      fireSafetyChecklist7: zod.boolean().optional(),
      fireSafetyChecklist8: zod.boolean().optional(),
      fireSafetyChecklist9: zod.boolean().optional(),
      fireSafetyChecklist10: zod.boolean().optional(),
      fireSafetyComments1: zod.string().optional(),
      fireSafetyComments2: zod.string().optional(),
      fireSafetyComments3: zod.string().optional(),
      fireSafetyComments4: zod.string().optional(),
      fireSafetyComments5: zod.string().optional(),
      fireSafetyComments6: zod.string().optional(),
      fireSafetyComments7: zod.string().optional(),
      fireSafetyComments8: zod.string().optional(),
      fireSafetyComments9: zod.string().optional(),
      fireSafetyComments10: zod.string().optional(),
      // mechanicalChecklist1: zod.boolean().optional(),
      mechanicalChecklist2: zod.boolean().optional(),
      mechanicalChecklist3: zod.boolean().optional(),
      mechanicalChecklist4: zod.boolean().optional(),
      mechanicalChecklist5: zod.boolean().optional(),
      mechanicalChecklist6: zod.boolean().optional(),
      mechanicalComments1: zod.string().optional(),
      mechanicalComments2: zod.string().optional(),
      mechanicalComments3: zod.string().optional(),
      mechanicalComments4: zod.string().optional(),
      mechanicalComments5: zod.string().optional(),
      mechanicalComments6: zod.string().optional(),
      electricalChecklist1: zod.boolean().optional(),
      electricalChecklist2: zod.boolean().optional(),
      electricalChecklist3: zod.boolean().optional(),
      electricalChecklist4: zod.boolean().optional(),
      electricalChecklist5: zod.boolean().optional(),
      electricalComments1: zod.string().optional(),
      electricalComments2: zod.string().optional(),
      electricalComments3: zod.string().optional(),
      electricalComments4: zod.string().optional(),
      electricalComments5: zod.string().optional(),
      // plumbingChecklist1: zod.boolean().optional(),
      plumbingChecklist2: zod.boolean().optional(),
      plumbingChecklist3: zod.boolean().optional(),
      plumbingChecklist4: zod.boolean().optional(),
      plumbingChecklist5: zod.boolean().optional(),
      plumbingChecklist6: zod.boolean().optional(),
      plumbingChecklist7: zod.boolean().optional(),
      plumbingComments1: zod.string().optional(),
      plumbingComments2: zod.string().optional(),
      plumbingComments3: zod.string().optional(),
      plumbingComments4: zod.string().optional(),
      plumbingComments5: zod.string().optional(),
      plumbingComments6: zod.string().optional(),
      plumbingComments7: zod.string().optional(),
      othersChecklist1: zod.boolean().optional(),
      othersChecklist2: zod.boolean().optional(),
      othersChecklist3: zod.boolean().optional(),
      othersComments1: zod.string().optional(),
      othersComments2: zod.string().optional(),
      othersComments3: zod.string().optional(),
      // tarDesignation: zod.string().optional(),
      // tarConfirmationDate: zod.string().optional(),
      // rddDesignation: zod.string().optional(),
      // rddConfirmationDate: zod.string().optional(),
    }),
  })
);

export type Form08SchemaType = zod.infer<typeof Form08Schema>;
