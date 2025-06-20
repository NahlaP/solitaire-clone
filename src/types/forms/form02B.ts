import { z as zod } from 'zod';
import { IBaseForm, BaseFormSchema } from '../base';
import { Signature } from 'src/components/signature/singature-card';
import { siLK } from '@mui/material/locale';

export type IForm02B = IBaseForm & {
  formFields: {
    // tarName: string;
    // tarDesignation: string;
    // tarContactNo: string;
    // tarEmail: string;
    // designerName: string;
    designerFirstName: string;
    designerLastName: string;
    designerContactNo: string;
    designerEmail: string;
    designerCompany: string;
    designerAddress: string;
    designerWebsite: string;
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
    signatures?: Signature[];
  };
};

export const Form02BSchema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      // tarName: zod.string().min(1, { message: 'Name is required' }),
      // tarDesignation: zod.string().min(1, { message: 'Designation is required' }),
      // tarContactNo: zod.string().min(1, { message: 'Contact No is required' }),
      // tarEmail: zod.string().min(1, { message: 'Email is required' }),
      designerFirstName: zod.string().min(1, { message: 'First Name is required' }),
      designerLastName: zod.string().min(1, { message: 'Last Name is required' }),
      designerContactNo: zod.string(),
      designerEmail: zod.string(),
      designerCompany: zod.string(),
      designerAddress: zod.string(),
      designerWebsite: zod.string(),
      singatures: zod
        .array(
          zod.object({
            imageUrl: zod.string().url({ message: 'Invalid image URL' }),
            name: zod.string().min(1, { message: 'Name is required' }),
            description: zod.string().optional(),
            date: zod.string().optional(), // Optional date field
          })
        )
        .optional(),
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
      // contractorName: zod.string(),
      // contractorContactNo: zod.string(),
      // contractorEmail: zod.string(),
      // contractorCompany: zod.string(),
      // contractorAddress: zod.string(),
      // contractorWebsite: zod.string(),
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
    }),
  })
);

export type Form02BSchemaType = zod.infer<typeof Form02BSchema>;
