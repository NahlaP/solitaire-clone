import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm21 = IBaseForm & {
    fields: {
        tarConfirmationDate?: string;
        architecturalSnagsCompletionDate?: string;
        mepSnagsCompletionDate?: string;
        cdCompletionCertificateCompletionDate?: string;
        municipalityCompletionCertificateCompletionDate?: string;
        closeOutAndAsBuiltDrawingsCompletionDate?: string;
        checklist1?: boolean;
        checklist2?: boolean;
        rddConfirmationDate?: string;
        financeConfirmationDate?: string;
        generalManagerConfirmationDate?: string;
    };
}

export const Form21Schema = FormBaseSchema.merge(zod.object({
    fields: zod.object({
        tarConfirmationDate: zod.string(),
        architecturalSnagsCompletionDate: zod.string(),
        mepSnagsCompletionDate: zod.string(),
        cdCompletionCertificateCompletionDate: zod.string(),
        municipalityCompletionCertificateCompletionDate: zod.string(),
        closeOutAndAsBuiltDrawingsCompletionDate: zod.string(),
        checklist1: zod.boolean(),
        checklist2: zod.boolean(),
        rddConfirmationDate: zod.string(),
        financeConfirmationDate: zod.string(),
        generalManagerConfirmationDate: zod.string(),
    })
}));

export type Form21SchemaType = zod.infer<typeof Form21Schema>;