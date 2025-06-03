import { z as zod } from 'zod';
import { BaseFormSchema, IBaseForm } from '../base';


export type IFormKOMInvite = IBaseForm & {
  formFields: {
    to: string[];
    cc?: string[];
    bcc?: string[];
    meetingLink: string;
    meetingTime: string;
    message: string;
    comment: string;
  };
}

export const FormKOMInviteSchema = BaseFormSchema.merge(zod.object({
  formFields: zod.object({
    to: zod.array(zod.string().email()).min(1, "At least one email is required"),
    cc: zod.array(zod.string().email()).optional(),
    bcc: zod.array(zod.string().email()).optional(),
    meetingLink: zod.string().min(1, "Meeting link is required"),
    meetingTime: zod.string().min(1, "Meeting time is required"),
    message: zod.string().min(1, "Message is required"),
    comment: zod.string().optional()
  })
}));

export type FormKOMInviteSchemaType = zod.infer<typeof FormKOMInviteSchema>;
