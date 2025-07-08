import { z as zod } from 'zod';

import { type IBaseForm, FormBaseSchema } from 'src/types/forms/form';
import { BaseFormSchema } from '../base';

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
};

const mustBeTrue = zod.boolean().optional();
const fileType = zod.union([zod.string(), zod.instanceof(File)]).optional();

export const Form18Schema = BaseFormSchema.merge(
  zod.object({
    formFields: zod.object({
      civilDefenseFLSDrawingApproval: mustBeTrue,
      civilDefenseCompletionCertificate: mustBeTrue,
      civilothers: mustBeTrue,
      statusAndComments1: zod.string().optional(),
      civilDefenseLPGdrawingsApproval: mustBeTrue,
      municipalityBuildingApprovalCompletionCertificate: mustBeTrue,
      statusAndComments2: zod.string().optional(),
      foodAuthority: mustBeTrue,
      balady: mustBeTrue,
      statusAndComments3: zod.string().optional(),
      testReportChecklist1: mustBeTrue,
      testReportChecklist2: mustBeTrue,
      testReportChecklist3: mustBeTrue,
      testReportChecklist4: mustBeTrue,
      testReportChecklist5: mustBeTrue,
      testReportChecklist6: mustBeTrue,
      testReportChecklist7: mustBeTrue,
      testReportChecklist8: mustBeTrue,
      testReportChecklist9: mustBeTrue,
      testReportChecklist10: mustBeTrue,
      testReportChecklist11: mustBeTrue,
      testReportChecklist11Upload: fileType,
      testReportChecklist12: mustBeTrue,
      testReportChecklist12Upload: fileType,
      testReportChecklist13: mustBeTrue,
      testReportChecklist13Upload: fileType,
      testReportChecklist14: mustBeTrue,
      testReportChecklist14Upload: fileType,
      testReportChecklist15: mustBeTrue,
      testReportChecklist15Upload: fileType,
      testReportChecklist16: mustBeTrue,
      testReportChecklist16Upload: fileType,
      testReportChecklist17: mustBeTrue,
      testReportChecklist17Upload: fileType,
      testReportChecklist18: mustBeTrue,
      testReportChecklist18Upload: fileType,
      testReportChecklist19: mustBeTrue,
      testReportChecklist19Upload: fileType,
      testReportComment1: zod.string().optional(),
      testReportComment2: zod.string().optional(),
      testReportComment3: zod.string().optional(),
      testReportComment4: zod.string().optional(),
      testReportComment5: zod.string().optional(),
      testReportComment6: zod.string().optional(),
      testReportComment7: zod.string().optional(),
      testReportComment8: zod.string().optional(),
      testReportComment9: zod.string().optional(),
      testReportComment10: zod.string().optional(),
      testReportComment11: zod.string().optional(),
      testReportComment12: zod.string().optional(),
      testReportComment13: zod.string().optional(),
      testReportComment14: zod.string().optional(),
      testReportComment15: zod.string().optional(),
      testReportComment16: zod.string().optional(),
      testReportComment17: zod.string().optional(),
      testReportComment18: zod.string().optional(),
      testReportComment19: zod.string().optional(),
      archSnagChecklist: mustBeTrue,
      mepSnagChecklist: mustBeTrue,
      archSnagComments: zod.string().optional(),
      mepSnagComments: zod.string().optional(),
      othersChecklist1: mustBeTrue,
      othersChecklist1Upload: fileType,
      othersChecklist2: mustBeTrue,
      othersChecklist2Upload: fileType,
      othersChecklist3: mustBeTrue,
      othersChecklist3Upload: fileType,
      othersChecklist4: mustBeTrue,
      othersChecklist4Upload: fileType,
      othersChecklist5: mustBeTrue,
      othersChecklist5Upload: fileType,
      othersChecklist6: mustBeTrue,
      othersChecklist6Upload: fileType,
      othersChecklistComments1: zod.string().optional(),
      othersChecklistComments2: zod.string().optional(),
      othersChecklistComments3: zod.string().optional(),
      othersChecklistComments4: zod.string().optional(),
      othersChecklistComments5: zod.string().optional(),
      othersChecklistComments6: zod.string().optional(),
      tarSubmissionDate: zod.string().optional(),
      rddCheckDate: zod.string().optional(),
    }),
  })
);

export type Form18SchemaType = zod.infer<typeof Form18Schema>;
