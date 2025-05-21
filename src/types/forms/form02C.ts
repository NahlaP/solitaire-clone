import { z as zod } from 'zod';
import { IBaseForm, BaseFormSchema } from '../base';




export type IForm02C = IBaseForm &  {
    formFields: {
        contractorFirstName: string;
        contractorLastName: string;
        contractorContactNo: string;
        contractorEmail: string;
        contractorCompany: string;
        contractorAddress: string;
        contractorWebsite: string;
        // tarName: string;
        // tarDesignation: string;
        // tarContactNo: string;
        // tarEmail: string;
        // designerName: string;
        // designerContactNo: string;
        // designerEmail: string;
        // designerCompany: string;
        // designerAddress: string;
        // designerWebsite: string;
        // designerAtt1Name: string;
        // designerAtt1Id: string;
        // designerAtt2Name: string;
        // designerAtt2Id: string;
        // designerAtt3Name: string;
        // designerAtt3Id: string;
        // designerAtt4Name: string;
        // designerAtt4Id: string;
        // designerAtt5Name: string;
        // designerAtt5Id: string;
        // contractorName: string;
        // contractorContactNo: string;
        // contractorEmail: string;
        // contractorCompany: string;
        // contractorAddress: string;
        // contractorWebsite: string;
        // contractorAtt1Name: string;
        // contractorAtt1Id: string;
        // contractorAtt2Name: string;
        // contractorAtt2Id: string;
        // contractorAtt3Name: string;
        // contractorAtt3Id: string;
        // contractorAtt4Name: string;
        // contractorAtt4Id: string;
        // contractorAtt5Name: string;
        // contractorAtt5Id: string;
    };
}

export const Form02CSchema = BaseFormSchema.merge(  zod.object({
  formFields: zod.object({
    // tarName: zod.string().min(1, { message: 'Name is required' }),
    // tarDesignation: zod.string().min(1, { message: 'Designation is required' }),
    // tarContactNo: zod.string().min(1, { message: 'Contact No is required' }),
    // tarEmail: zod.string().min(1, { message: 'Email is required' }),
    // designerName: zod.string(),
    // designerContactNo: zod.string(),
    // designerEmail: zod.string(),
    // designerCompany: zod.string(),
    // designerAddress: zod.string(),
    // designerWebsite: zod.string(),
    // designerAtt1Name: zod.string(),
    // designerAtt1Id: zod.string(),
    // designerAtt2Name: zod.string(),
    // designerAtt2Id: zod.string(),
    // designerAtt3Name: zod.string(),
    // designerAtt3Id: zod.string(),
    // designerAtt4Name: zod.string(),
    // designerAtt4Id: zod.string(),
    // designerAtt5Name: zod.string(),
    // designerAtt5Id: zod.string(),
    contractorFirstName: zod.string(),
    contractorLastName: zod.string(),
    contractorContactNo: zod.string(),
    contractorEmail: zod.string(),
    contractorCompany: zod.string(),
    contractorAddress: zod.string(),
    contractorWebsite: zod.string(),
    // contractorAtt1Name: zod.string(),
    // contractorAtt1Id: zod.string(),
    // contractorAtt2Name: zod.string(),
    // contractorAtt2Id: zod.string(),
    // contractorAtt3Name: zod.string(),
    // contractorAtt3Id: zod.string(),
    // contractorAtt4Name: zod.string(),
    // contractorAtt4Id: zod.string(),
    // contractorAtt5Name: zod.string(),
    // contractorAtt5Id: zod.string(),
  })
}));

export type Form02CSchemaType = zod.infer<typeof Form02CSchema>;
