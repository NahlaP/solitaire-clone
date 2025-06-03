import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';


// export type ICivilDefenseDrawing = {
//     fields: {
//         documentList: documentListItem[] | null;
//         rddComments: string;
//         rddReviewDate: string;
//         tarAcknowledgementDate: string;
//       };
// }

// export type documentListItem = {
//     id: number;
//     documentName: string;
//     fileReference: string;
//   }

export const civilDefenseDrawingListItemSchema = zod.object({
  id: zod.string().optional(),
  documentName: zod.string(),
  photoReference: zod.union([
    zod.string(),
    zod.instanceof(File),
  ]),
  uploadDate: zod.string().optional(),
});

export type civilDefenseDrawingListItemType = zod.infer<typeof civilDefenseDrawingListItemSchema>;

export const CivilDefenseDrawingFormSchema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      documentList: zod.array(civilDefenseDrawingListItemSchema),
    })
  })
);

export type CivilDefenseDrawingFormSchemaType = zod.infer<typeof CivilDefenseDrawingFormSchema>;


export type ICivilDefenseDrawing = IBaseForm & {
  formFields: {
    documentList?: civilDefenseDrawingListItemType[]
  }
}