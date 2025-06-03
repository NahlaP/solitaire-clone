import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';
import { t } from 'i18next';

// import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm07 = IBaseForm & {
  formFields: {
    tvrProposalTar: string;
    tvrProposalStatus: string;
    feasibiltyYes: boolean;
    // feasibiltyYesNo: boolean;
    feasibilityNo: boolean;
    feasabilityLanlord: string;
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
    // tarApprovalDate: string;
    feasibilityStatus: string;
    tarApprovalTar: string;
    tarApprovalDesignation: string;
    llPMFMName: string;
    rddName: string;
    FMStatus: string;
    RDDStatus: string;
    tarApprovalStatus: string;
  };
}

export const Form07Schema = BaseFormSchema.merge(zod.object({
  formFields: zod.object({
    costVariation: zod.number(),
    tvrProposalTar: zod.string(),
    tarApprovalStatus: zod.string(),
    tvrProposalStatus: zod.string(),
    feasibiltyYes: zod.boolean().optional(),
    // feasibiltyYesNo: zod.boolean(),
    feasabilityLanlord: zod.string(),
    feasibilityStatus: zod.string(),
    vat: zod.number(),
    tarApprovalTar: zod.string(),
    totalCost: zod.number(),
    tarProposalApprovalDate: zod.string(),
    landlordApprovalDate: zod.string(),
    tarConfirmationDate: zod.string(),
    tvrCompletionDate: zod.string(),
    tvrWorkClosureDate: zod.string(),
    floorManagerConfirmationDate: zod.string(),
    rddConfirmationDate: zod.string(),
    // tarApprovalDate: zod.string(),
    tarApprovalDesignation: zod.string(),
    llPMFMName: zod.string(),
    rddName: zod.string(),
    FMStatus: zod.string(),
    RDDStatus: zod.string(),
  })
}));

export type Form07SchemaType = zod.infer<typeof Form07Schema>;
