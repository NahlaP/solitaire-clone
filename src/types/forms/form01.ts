import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IForm01 = IBaseForm & {
  fields: {
    permittedUse: string;
    areaComment: string;
    commencementDate: string;
    commencementComment: string;
    estimatedOpeningDate: string;
    estimatedOpeningComment: string;
    leaseExpiryDate: string;
    leaseExpiryComment: string;
    buildingOpeningDate: string;
    buildingOpeningComment: string;
    handOverDate: string;
    handoverComment: string;
    conceptDesignDate: string;
    conceptDesignComment: string;
    detailedDesignDate: string;
    detailedDesignComment: string;
    notifiedBy: string;
    dateContacted: string;
    // leasing admin section
    leasingAdminName: string;
    dateIssued: string;
    approvedLeasingName: string;
  },
  
};

export const Form01Schema = FormBaseSchema.merge(  zod.object({
  fields: zod.object({
    permittedUse: zod.string(),
    areaComment: zod.string(),
    commencementDate: zod.string(),
    commencementComment: zod.string(),
    estimatedOpeningDate:zod.string(),
    estimatedOpeningComment: zod.string(),
    leaseExpiryDate: zod.string(),
    leaseExpiryComment:zod.string(),
    buildingOpeningDate: zod.string(),
    buildingOpeningComment: zod.string(),
    handOverDate: zod.string(),
    handoverComment: zod.string(),
    conceptDesignDate: zod.string(),
    conceptDesignComment: zod.string(),
    detailedDesignDate: zod.string(),
    detailedDesignComment: zod.string(),
    dateIssued: zod.string(),
    notifiedBy: zod.string(),
    dateContacted: zod.string(),
  })
}));

export type Form01SchemaType = zod.infer<typeof Form01Schema>;

