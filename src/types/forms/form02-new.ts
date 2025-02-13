import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';
import { link } from 'fs';



export type IForm02 = IBaseForm &  {
    fields: {
        tarName: string;
        tarDesignation: string;
        tarContactNo: string;
        tarEmail: string;
        designerName: string;

        designerContactNo: string;
        designerEmail: string;
        designerCompany: string;
        designerAddress: string;
        designerWebsite: string;
        designerAtt1Name: string;
        designerAtt1Id: string;
        designerAtt2Name: string;
        designerAtt2Id: string;
        designerAtt3Name: string;
        designerAtt3Id: string;
        designerAtt4Name: string;
        designerAtt4Id: string;
        designerAtt5Name: string;
        designerAtt5Id: string;
        designerAttachment: string[];

        contractorName: string;
        contractorContactNo: string;
        contractorEmail: string;
        contractorCompany: string;
        contractorAddress: string;
        contractorWebsite: string;
        contractorAtt1Name: string;
        contractorAtt1Id: string;
        contractorAtt2Name: string;
        contractorAtt2Id: string;
        contractorAtt3Name: string;
        contractorAtt3Id: string;
        contractorAtt4Name: string;
        contractorAtt4Id: string;
        contractorAtt5Name: string;
        contractorAtt5Id: string;
    };
}

export const Form02Schema = FormBaseSchema.merge(  zod.object({
  fields: zod.object({
    tarName: zod.string(),
    tarDesignation: zod.string(),
    tarContactNo: zod.string(),
    tarEmail: zod.string(),
    tarStatus: zod.enum(['tennant_to_submit', 'rdd_to_review', 'under_review', 'completed']),
    tarSubmittedDate: zod.string(),
    tarApproveddDate: zod.string(),

    designerName: zod.string(),
    designerContactNo: zod.string(),
    designerEmail: zod.string(),
    designerCompany: zod.string(),
    designerAddress: zod.string(),
    designerWebsite: zod.string(),
    designerAttachment: zod.array(zod.object({
      id: zod.string(),
      name: zod.string(),
      link: zod.string()
    })),
    designerStatus: zod.enum(['tennant_to_submit', 'rdd_to_review', 'under_review', 'completed']),
    designerSubmittedDate: zod.string(),
    designerApproveddDate: zod.string(),
    
    contractorName: zod.string(),
    contractorContactNo: zod.string(),
    contractorEmail: zod.string(),
    contractorCompany: zod.string(),
    contractorAddress: zod.string(),
    contractorWebsite: zod.string(),
    contractorAttachment: zod.array(zod.object({
      id: zod.string(),
      name: zod.string(),
      link: zod.string()
    })),
    contractorrStatus: zod.enum(['tennant_to_submit', 'rdd_to_review', 'under_review', 'completed']),
    contractorSubmittedDate: zod.string(),
    contractorApproveddDate: zod.string(),
    
  })
}));

export type Form02SchemaType = zod.infer<typeof Form02Schema>;
