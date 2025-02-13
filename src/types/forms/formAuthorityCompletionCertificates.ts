import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IAuthorityCompletionCertificates = {
    fields: {
        documentList: documentListItem[] | null;
        rddComments: string;
        rddReviewDate: string;
        tarAcknowledgementDate: string;
      };
}

export type documentListItem = {
    id: number;
    documentName: string;
    fileReference: string;
  }