import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type INotes = IBaseForm & {
  fields: {
    noteList: Note[] | null;
  };
};

export type Note = {
  id: string;
  subject: string;
  body: string; // HTML content
  userId: string;
  unitId?: string | null;
  date: string; // ISO 8601
  isDeleted?: boolean;
};
