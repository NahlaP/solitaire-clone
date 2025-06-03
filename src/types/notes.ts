import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type INotes = IBaseForm & {
    fields: {
      noteList: Note[] | null;
    };
  }

  export type Note = {
    id: number;
    text: string;
    date: string;
  }