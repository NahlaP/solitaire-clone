import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';

export type IForm12 = IBaseForm & {
  formFields: {
    // drainageConnectionChecklist: boolean;
    drainageConnectionSubChecklist1: boolean;
    drainageConnectionSubChecklist2: boolean;
    drainageConnectionSubChecklist3: boolean;
    // waterSupplyConnectionChecklist: boolean;
    waterSupplyConnectionSubChecklist1: boolean;
    waterSupplyConnectionSubChecklist2: boolean;
    waterSupplyConnectionSubChecklist3: boolean;
    waterSupplyConnectionSubChecklist4: boolean;
    // energisingTenantDBChecklist: boolean;
    energisingTenantDBSubChecklist1: boolean;
    energisingTenantDBSubChecklist2: boolean;
    // fireAlarmConnectionChecklist: boolean;
    fireAlarmConnectionSubChecklist1: boolean;
    fireAlarmConnectionSubChecklist2: boolean;
    // fireFightingChecklist: boolean;
    fireFightingSubChecklist1: boolean;
    fireFightingSubChecklist2: boolean;
    // chilledWaterConnectionChecklist: boolean;
    chilledWaterConnectionSubChecklist1: boolean;
    chilledWaterConnectionSubChecklist2: boolean;
    chilledWaterConnectionSubChecklist3: boolean;
    // lpgChecklist: boolean;
    lpgSubChecklist1: boolean;
    lpgSubChecklist2: boolean;
    lpgSubChecklist3: boolean;
    // rddConfirmationDate: string;
    // landLordName: string;
    // landLordConfirmationDate: string;
  };
};

// prettier-ignore
const mustBeTrue = zod.boolean().refine(value => value === true, {message: 'This checkbox must be true'});

// prettier-ignore
export const Form12Schema = BaseFormSchema.merge(zod.object({
  formFields: zod.object({
    // drainageConnectionChecklist: mustBeTrue,
    drainageConnectionSubChecklist1: mustBeTrue,
    drainageConnectionSubChecklist2: mustBeTrue,
    drainageConnectionSubChecklist3: mustBeTrue,
    // waterSupplyConnectionChecklist: mustBeTrue,
    waterSupplyConnectionSubChecklist1: mustBeTrue,
    waterSupplyConnectionSubChecklist2: mustBeTrue,
    waterSupplyConnectionSubChecklist3: mustBeTrue,
    waterSupplyConnectionSubChecklist4: mustBeTrue,
    // energisingTenantDBChecklist: mustBeTrue,
    energisingTenantDBSubChecklist1: mustBeTrue,
    energisingTenantDBSubChecklist2: mustBeTrue,
    // fireAlarmConnectionChecklist: mustBeTrue,
    fireAlarmConnectionSubChecklist1: mustBeTrue,
    fireAlarmConnectionSubChecklist2: mustBeTrue,
    // fireFightingChecklist: mustBeTrue,
    fireFightingSubChecklist1: mustBeTrue,
    fireFightingSubChecklist2: mustBeTrue,
    // chilledWaterConnectionChecklist: mustBeTrue,
    chilledWaterConnectionSubChecklist1: mustBeTrue,
    chilledWaterConnectionSubChecklist2: mustBeTrue,
    chilledWaterConnectionSubChecklist3: mustBeTrue,
    // lpgChecklist: mustBeTrue,
    lpgSubChecklist1: mustBeTrue,
    lpgSubChecklist2: mustBeTrue,
    lpgSubChecklist3: mustBeTrue,
    // rddConfirmationDate: zod.string(),
    // landLordName: zod.string(),
    // landLordConfirmationDate: zod.string(),
  })
}));

export type Form12SchemaType = zod.infer<typeof Form12Schema>;
