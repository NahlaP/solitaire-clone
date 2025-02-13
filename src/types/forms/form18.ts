import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';

// clarify if each check fields has comments
export type IForm18 = IBaseForm & {
  fields: {
    civilDefenseFLSDrawingApproval: boolean;
    civilDefenseCompletionCertificate: boolean;
    civilothers: boolean;
    statusAndComments1: string;
    civilDefenseLPGdrawingsApproval: boolean;
    municipalityBuildingApprovalCompletionCertificate: boolean;
    statusAndComments2: string;
    foodAuthority: boolean;
    balady: boolean;
    statusAndComments3: string;
    testReportChecklist1: boolean;
    testReportChecklist2: boolean;
    testReportChecklist3: boolean;
    testReportChecklist4: boolean;
    testReportChecklist5: boolean;
    testReportChecklist6: boolean;
    testReportChecklist7: boolean;
    testReportChecklist8: boolean;
    testReportChecklist9: boolean;
    testReportChecklist10: boolean;
    testReportChecklist11: boolean;
    testReportChecklist12: boolean;
    testReportChecklist13: boolean;
    testReportChecklist14: boolean;
    testReportChecklist15: boolean;
    testReportChecklist16: boolean;
    testReportChecklist17: boolean;
    testReportChecklist18: boolean;
    testReportChecklist19: boolean;
    testReportComment1: string;
    testReportComment2: string;
    testReportComment3: string;
    testReportComment4: string;
    testReportComment5: string;
    testReportComment6: string;
    testReportComment7: string;
    testReportComment8: string;
    testReportComment9: string;
    testReportComment10: string;
    testReportComment11: string;
    testReportComment12: string;
    testReportComment13: string;
    testReportComment14: string;
    testReportComment15: string;
    testReportComment16: string;
    testReportComment17: string;
    testReportComment18: string;
    testReportComment19: string;
    archSnagChecklist: boolean;
    mepSnagChecklist: boolean;
    archSnagComments: string;
    mepSnagComments: string;
    othersChecklist1: boolean;
    othersChecklist2: boolean;
    othersChecklist3: boolean;
    othersChecklist4: boolean;
    othersChecklist5: boolean;
    othersChecklist6: boolean;
    othersChecklistComments1: string;
    othersChecklistComments2: string;
    othersChecklistComments3: string;
    othersChecklistComments4: string;
    othersChecklistComments5: string;
    othersChecklistComments6: string;
    tarSubmissionDate: string;
    rddCheckDate: string;
  };
}

export const Form18Schema = FormBaseSchema.merge(zod.object({
  fields: zod.object({
    civilDefenseFLSDrawingApproval: zod.boolean(),
    civilDefenseCompletionCertificate: zod.boolean(),
    civilothers: zod.boolean(),
    statusAndComments1: zod.string(),
    civilDefenseLPGdrawingsApproval: zod.boolean(),
    municipalityBuildingApprovalCompletionCertificate: zod.boolean(),
    statusAndComments2: zod.string(),
    foodAuthority: zod.boolean(),
    balady: zod.boolean(),
    statusAndComments3: zod.string(),
    testReportChecklist1: zod.boolean(),
    testReportChecklist2: zod.boolean(),
    testReportChecklist3: zod.boolean(),
    testReportChecklist4: zod.boolean(),
    testReportChecklist5: zod.boolean(),
    testReportChecklist6: zod.boolean(),
    testReportChecklist7: zod.boolean(),
    testReportChecklist8: zod.boolean(),
    testReportChecklist9: zod.boolean(),
    testReportChecklist10: zod.boolean(),
    testReportChecklist11: zod.boolean(),
    testReportChecklist12: zod.boolean(),
    testReportChecklist13: zod.boolean(),
    testReportChecklist14: zod.boolean(),
    testReportChecklist15: zod.boolean(),
    testReportChecklist16: zod.boolean(),
    testReportChecklist17: zod.boolean(),
    testReportChecklist18: zod.boolean(),
    testReportChecklist19: zod.boolean(),
    testReportComment1: zod.string(),
    testReportComment2: zod.string(),
    testReportComment3: zod.string(),
    testReportComment4: zod.string(),
    testReportComment5: zod.string(),
    testReportComment6: zod.string(),
    testReportComment7: zod.string(),
    testReportComment8: zod.string(),
    testReportComment9: zod.string(),
    testReportComment10: zod.string(),
    testReportComment11: zod.string(),
    testReportComment12: zod.string(),
    testReportComment13: zod.string(),
    testReportComment14: zod.string(),
    testReportComment15: zod.string(),
    testReportComment16: zod.string(),
    testReportComment17: zod.string(),
    testReportComment18: zod.string(),
    testReportComment19: zod.string(),
    archSnagChecklist: zod.boolean(),
    mepSnagChecklist: zod.boolean(),
    archSnagComments: zod.string(),
    mepSnagComments: zod.string(),
    othersChecklist1: zod.boolean(),
    othersChecklist2: zod.boolean(),
    othersChecklist3: zod.boolean(),
    othersChecklist4: zod.boolean(),
    othersChecklist5: zod.boolean(),
    othersChecklist6: zod.boolean(),
    othersChecklistComments1: zod.string(),
    othersChecklistComments2: zod.string(),
    othersChecklistComments3: zod.string(),
    othersChecklistComments4: zod.string(),
    othersChecklistComments5: zod.string(),
    othersChecklistComments6: zod.string(),
    tarSubmissionDate: zod.string(),
    rddCheckDate: zod.string(),
  })
}));

export type Form18SchemaType = zod.infer<typeof Form18Schema>;
