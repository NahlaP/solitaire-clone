import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm03 = IBaseForm & {
  fields: {
    komDate: string;
    tarAppointmentDate: string;
    designerAppointmentDate: string;
    conceptDesignSubmissionDate: string;
    archDetailCompliantSubmissionDate: string;
    mepDrawingCompliantSubmissionDate: string;
    contractorAppointmentDate: string;
    fitOutAsPerLeaseDate: string;
    municipalityBuildingPermitDate: string;
    civilDefenseFireLifeSafetyApprovalDate: string;
    civilDefenseShopDrawingApprovalLPGDate: string;
    weDrawingApprovalDate: string;
    othersDate: string;
    earlyUnitHandoverDate: string;
    siteMobilizationNOCDate: string;
    leaseFitOutCommencementDate: string;
    ceilingClosureDate: string;
    shopFrontStartDate: string;
    secondFixStartDate: string;
    shopFrontCompletionAndSignageDate: string;
    mepServicesEnergisationStartDate: string;
    merchandisingStartDate: string;
    estimatedOpeningTradeDate: string;
    penalty: number;
    time: number;
    tarConfirmationDate: string;
    landlordConfirmationDate: string;
  };
}

export const Form03Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    komDate: zod.string(),
    tarAppointmentDate: zod.string(),
    designerAppointmentDate: zod.string(),
    conceptDesignSubmissionDate: zod.string(),
    archDetailCompliantSubmissionDate: zod.string(),
    mepDrawingCompliantSubmissionDate: zod.string(),
    contractorAppointmentDate: zod.string(),
    fitOutAsPerLeaseDate: zod.string(),
    municipalityBuildingPermitDate: zod.string(),
    civilDefenseFireLifeSafetyApprovalDate: zod.string(),
    civilDefenseShopDrawingApprovalLPGDate: zod.string(),
    weDrawingApprovalDate: zod.string(),
    othersDate: zod.string(),
    earlyUnitHandoverDate: zod.string(),
    siteMobilizationNOCDate: zod.string(),
    leaseFitOutCommencementDate: zod.string(),
    ceilingClosureDate: zod.string(),
    shopFrontStartDate: zod.string(),
    secondFixStartDate: zod.string(),
    shopFrontCompletionAndSignageDate: zod.string(),
    mepServicesEnergisationStartDate: zod.string(),
    merchandisingStartDate: zod.string(),
    estimatedOpeningTradeDate: zod.string(),
    penalty: zod.number(),
    time: zod.number(),
    tarConfirmationDate: zod.string(),
    landlordConfirmationDate: zod.string(),
  })
}));

export type Form03SchemaType = zod.infer<typeof Form03Schema>;
