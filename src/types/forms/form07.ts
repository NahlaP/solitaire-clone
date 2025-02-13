import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm07 = IBaseForm & {
  fields: {
    feasibilityYes: boolean;
    feasibilityNo: boolean;
    costVariation: number;
    vat: number;
    totalCost: number;
    tarProposalApprovalDate: string;
    landlordApprovalDate: string;
    tarConfirmationDate: string;
    tvrCompletionDate: string;
    tvrWorkClosureDate: string;
    floorManagerConfirmationDate: string;
    rddConfirmationDate: string;
    tarApprovalDate: string;
  };
}

export const Form07Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    feasibilityYes: zod.boolean(),
    feasibilityNo: zod.boolean(),
    costVariation: zod.number(),
    vat: zod.number(),
    totalCost: zod.number(),
    tarProposalApprovalDate: zod.string(),
    landlordApprovalDate: zod.string(),
    tarConfirmationDate: zod.string(),
    tvrCompletionDate: zod.string(),
    tvrWorkClosureDate: zod.string(),
    floorManagerConfirmationDate: zod.string(),
    rddConfirmationDate: zod.string(),
    tarApprovalDate: zod.string(),
  })
}));

export type Form07SchemaType = zod.infer<typeof Form07Schema>;
