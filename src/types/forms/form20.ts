import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm20 = IBaseForm & {
    fields: {
        conceptDesignSubmissionLeaseDate?: string;
        conceptDesignSubmissionStartDate?: string;
        conceptDesignSubmissionApproveDate?: string;
        conceptDesignSubmissionDelay?: string;
        detailDesignMEPSubmissionLeaseDate?: string;
        detailDesignMEPSubmissionStartDate?: string;
        detailDesignMEPSubmissionApproveDate?: string;
        detailDesignMEPSubmissionDelay?: string;
        detailDesignARCHSubmissionLeaseDate?: string;
        detailDesignARCHSubmissionStartDate?: string;
        detailDesignARCHSubmissionApproveDate?: string;
        detailDesignARCHSubmissionDelay?: string;
        leaseNotificationDate?: string;
        leaseNotificationRemarks?: string;
        komDate?: string;
        komRemarks?: string;
        lodIssuanceDate?: string;
        lodIssuanceRemarks?: string;
        leaseHandoverToTenantDate?: string;
        leaseHandoverToTenantRemarks?: string;
        handoverAsPerLeaseDate?: string;
        handoverAsPerLeaseRemarks?: string;
        actualHandoverToTenantDate?: string;
        actualHandoverToTenantRemarks?: string;
        fitOutPeriodDate?: string;
        fitOutPeriodRemarks?: string;
        leaseOpeningDate?: string;
        leaseOpeningRemarks?: string;
        fitOutWorkPermitIssuanceDate?: string;
        fitOutWorkPermitIssuanceRemarks?: string;
        tvrPeriodDate?: string;
        tvrPeriodRemarks?: string;
        fitOutCompletionDate?: string;
        fitOutCompletionRemarks?: string;
        authorityApprovalDate?: string;
        authorityApprovalRemarks?: string;
        unitMerchandiseOnDate?: string;
        unitMerchandiseOnRemarks?: string;
        pttSignedDate?: string;
        pttSignedRemarks?: string;
        closeOutDocumentsReceivedDate?: string;
        closeOutDocumentsReceivedRemarks?: string;
        actualOpeningDate?: string;
        actualOpeningRemarks?: string;
        rddConfirmationDate?: string;
        landlordConfirmationDate?: string;
    };
}

export const Form20Schema = FormBaseSchema.merge(zod.object({
    fields: zod.object({
        conceptDesignSubmissionLeaseDate: zod.string(),
        conceptDesignSubmissionStartDate: zod.string(),
        conceptDesignSubmissionApproveDate: zod.string(),
        conceptDesignSubmissionDelay: zod.string(),
        detailDesignMEPSubmissionLeaseDate: zod.string(),
        detailDesignMEPSubmissionStartDate: zod.string(),
        detailDesignMEPSubmissionApproveDate: zod.string(),
        detailDesignMEPSubmissionDelay: zod.string(),
        detailDesignARCHSubmissionLeaseDate: zod.string(),
        detailDesignARCHSubmissionStartDate: zod.string(),
        detailDesignARCHSubmissionApproveDate: zod.string(),
        detailDesignARCHSubmissionDelay: zod.string(),
        leaseNotificationDate: zod.string(),
        leaseNotificationRemarks: zod.string(),
        komDate: zod.string(),
        komRemarks: zod.string(),
        lodIssuanceDate: zod.string(),
        lodIssuanceRemarks: zod.string(),
        leaseHandoverToTenantDate: zod.string(),
        leaseHandoverToTenantRemarks: zod.string(),
        handoverAsPerLeaseDate: zod.string(),
        handoverAsPerLeaseRemarks: zod.string(),
        actualHandoverToTenantDate: zod.string(),
        actualHandoverToTenantRemarks: zod.string(),
        fitOutPeriodDate: zod.string(),
        fitOutPeriodRemarks: zod.string(),
        leaseOpeningDate: zod.string(),
        leaseOpeningRemarks: zod.string(),
        fitOutWorkPermitIssuanceDate: zod.string(),
        fitOutWorkPermitIssuanceRemarks: zod.string(),
        tvrPeriodDate: zod.string(),
        tvrPeriodRemarks: zod.string(),
        fitOutCompletionDate: zod.string(),
        fitOutCompletionRemarks: zod.string(),
        authorityApprovalDate: zod.string(),
        authorityApprovalRemarks: zod.string(),
        unitMerchandiseOnDate: zod.string(),
        unitMerchandiseOnRemarks: zod.string(),
        pttSignedDate: zod.string(),
        pttSignedRemarks: zod.string(),
        closeOutDocumentsReceivedDate: zod.string(),
        closeOutDocumentsReceivedRemarks: zod.string(),
        actualOpeningDate: zod.string(),
        actualOpeningRemarks: zod.string(),
        rddConfirmationDate: zod.string(),
        landlordConfirmationDate: zod.string(),
    })
}));

export type Form20SchemaType = zod.infer<typeof Form20Schema>;