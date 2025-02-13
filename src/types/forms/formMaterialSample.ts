import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

// need clarification on the fields
export type IMaterialSample = {
    fields: {
        materialList: materialListItem[] | null;
        rddDesignInspectionDate: string;
        tarAcknowledgementDate: string;
      };
}

export type materialListItem = {
    id: number;
    materialName: string;
    itemDescription: string;
    photoReference: string;
    status: string;
  }