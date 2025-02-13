import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

export type ITenantMerchandise = {
    fields: {
        merchandiseList: merchandiseListItem[] | null;
        rddDesignInspectionDate: string;
        tarAcknowledgementDate: string;
      };
}

export type merchandiseListItem = {
    id: number;
    merchandiseName: string;
    merchandiseDescription: string;
    photoReference: string;
    status: string;
  }