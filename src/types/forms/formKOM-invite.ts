import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type IFormKOMInvite = IBaseForm & {
  fields: {
    to: string[];
    cc: string[];
    bcc: string[];
    meetingLink: string;
    meetingTime: string;
    message: string;
    comment: string;
  };
}

export const FormKOMInviteSchema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    to: zod.array(zod.string()),
    cc: zod.array(zod.string()),
    bcc: zod.array(zod.string()),
    meetingLink: zod.string(),
    meetingTime: zod.string(),
    message: zod.string(),
    comment: zod.string(),
  })
}));

export type FormKOMInviteSchemaType = zod.infer<typeof FormKOMInviteSchema>;
