import { z as zod } from 'zod';
import { BaseFormSchema } from '../base';
import { ex } from '@fullcalendar/core/internal-common';


export type IAuthorityCompletionCertificates = {
  fields: {
    documentList: documentListItem[] | null;
    // rddComments: string;
    // rddReviewDate: string;
    // tarAcknowledgementDate: string;
  };
}

export type documentListItem = {
  id: number;
  documentName: string;
  fileReference: string;
}


export const documentListItemSchema = zod.object({
  id: zod.string().optional(),
  documentName: zod.string().min(1, 'Document Name is required'),
  fileReference: zod.union([
    zod.string(),
    zod.instanceof(File),
  ]),
});

export type documentListItemType = zod.infer<typeof documentListItemSchema>;

export const formAuthorityCompletionCertificatesSchema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      documentList: zod.array(documentListItemSchema).min(1, 'At least one document is required'),
    })
  })
);

export type FormAuthorityCompletionCertificatesSchemaType = zod.infer<typeof formAuthorityCompletionCertificatesSchema>;