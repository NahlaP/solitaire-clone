import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm12 = IBaseForm & {
  fields: {
    drainageConnectionChecklist: boolean;
    drainageConnectionSubChecklist1: boolean;
    drainageConnectionSubChecklist2: boolean;
    drainageConnectionSubChecklist3: boolean;
    waterSupplyConnectionChecklist: boolean;
    waterSupplyConnectionSubChecklist1: boolean;
    waterSupplyConnectionSubChecklist2: boolean;
    waterSupplyConnectionSubChecklist3: boolean;
    waterSupplyConnectionSubChecklist4: boolean;
    energisingTenantDBChecklist: boolean;
    energisingTenantDBSubChecklist1: boolean;
    energisingTenantDBSubChecklist2: boolean;
    fireAlarmConnectionChecklist: boolean;
    fireAlarmConnectionSubChecklist1: boolean;
    fireAlarmConnectionSubChecklist2: boolean;
    fireFightingChecklist: boolean;
    fireFightingSubChecklist1: boolean;
    fireFightingSubChecklist2: boolean;
    chilledWaterConnectionChecklist: boolean;
    chilledWaterConnectionSubChecklist1: boolean;
    chilledWaterConnectionSubChecklist2: boolean;
    chilledWaterConnectionSubChecklist3: boolean;
    lpgChecklist: boolean;
    lpgSubChecklist1: boolean;
    lpgSubChecklist2: boolean;
    lpgSubChecklist3: boolean;
    rddConfirmationDate: string;
    landLordName: string;
    landLordConfirmationDate: string;
  };
}

export const Form12Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    drainageConnectionChecklist: zod.boolean(),
    drainageConnectionSubChecklist1: zod.boolean(),
    drainageConnectionSubChecklist2: zod.boolean(),
    drainageConnectionSubChecklist3: zod.boolean(),
    waterSupplyConnectionChecklist: zod.boolean(),
    waterSupplyConnectionSubChecklist1: zod.boolean(),
    waterSupplyConnectionSubChecklist2: zod.boolean(),
    waterSupplyConnectionSubChecklist3: zod.boolean(),
    waterSupplyConnectionSubChecklist4: zod.boolean(),
    energisingTenantDBChecklist: zod.boolean(),
    energisingTenantDBSubChecklist1: zod.boolean(),
    energisingTenantDBSubChecklist2: zod.boolean(),
    fireAlarmConnectionChecklist: zod.boolean(),
    fireAlarmConnectionSubChecklist1: zod.boolean(),
    fireAlarmConnectionSubChecklist2: zod.boolean(),
    fireFightingChecklist: zod.boolean(),
    fireFightingSubChecklist1: zod.boolean(),
    fireFightingSubChecklist2: zod.boolean(),
    chilledWaterConnectionChecklist: zod.boolean(),
    chilledWaterConnectionSubChecklist1: zod.boolean(),
    chilledWaterConnectionSubChecklist2: zod.boolean(),
    chilledWaterConnectionSubChecklist3: zod.boolean(),
    lpgChecklist: zod.boolean(),
    lpgSubChecklist1: zod.boolean(),
    lpgSubChecklist2: zod.boolean(),
    lpgSubChecklist3: zod.boolean(),
    rddConfirmationDate: zod.string(),
    landLordName: zod.string(),
    landLordConfirmationDate: zod.string(),
  })
}));

export type Form12SchemaType = zod.infer<typeof Form12Schema>;
