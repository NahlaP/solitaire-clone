import { type Form18SchemaType } from 'src/types/forms/form18';

interface ChecklistItem {
  checked?: boolean;
  label: string;
  comments?: string;
}

export function getLocalAuthorityApprovals1(data: Form18SchemaType): ChecklistItem[] {
  return [
    {
      checked: data.formFields.civilDefenseFLSDrawingApproval || false,
      label: 'Civil Defense FLS drawing Approval',
    },
    {
      checked: data.formFields.civilDefenseCompletionCertificate || false,
      label: 'Civil Defense Completion Certificate',
    },
    {
      checked: data.formFields.civilothers || false,
      label: 'OTHERS: (Shisha, CID, CB,Health Dept, etc.)',
    },
  ];
}

export function getLocalAuthorityApprovals2(data: Form18SchemaType): ChecklistItem[] {
  return [
    {
      checked: data.formFields.civilDefenseLPGdrawingsApproval,
      label: 'Civil Defense LPG drawings Approval (FB units)',
    },
    {
      checked: data.formFields.municipalityBuildingApprovalCompletionCertificate,
      label: 'Municipality Building Approval Completion Certificate',
    },
  ];
}

export function getLocalAuthorityApprovals3(data: Form18SchemaType): ChecklistItem[] {
  return [
    {
      checked: data.formFields.foodAuthority,
      label: 'Food Authority',
    },
    {
      checked: data.formFields.balady,
      label: 'Balady (Commercial Activity License)',
    },
  ];
}

export function getTestAndCertificates1(data: Form18SchemaType): ChecklistItem[] {
  return [
    {
      checked: data.formFields.testReportChecklist1,
      label:
        'Form 10 - Wet and dry area sub-flooring waterproofing / bitumen application, GC Screed Undertaking letter, pond test report, photos and Tenant&s Waterproofing certificate, warranty and Liability Letter',
      comments: data.formFields.testReportComment1,
    },
    {
      checked: data.formFields.testReportChecklist2,
      label: 'Form 10 - Drainage Gravity test report',
      comments: data.formFields.testReportComment2,
    },
    {
      checked: data.formFields.testReportChecklist3,
      label: 'Form 10 - Cold Water Supply pressure test report',
      comments: data.formFields.testReportComment3,
    },
    {
      checked: data.formFields.testReportChecklist4,
      label:
        'Form 12 - Cold Water Supply acitvation report, Tenant&s Water & Drainage Undertaking Letter with Chlorination water quality report from approved service provider (FB Units)',
      comments: data.formFields.testReportComment4,
    },
  ];
}

export function getTestAndCertificates2(data: Form18SchemaType): ChecklistItem[] {
  return [
    {
      checked: data.formFields.testReportChecklist5,
      label:
        'Form 10 - Fire Fighting SPR pressure test report with photos and calibration certificate',
      comments: data.formFields.testReportComment5,
    },
    {
      checked: data.formFields.testReportChecklist6,
      label:
        'Form 12 - Fire Fighting activation report with supervisory valve photos in opened position',
      comments: data.formFields.testReportComment6,
    },
    {
      checked: data.formFields.testReportChecklist7,
      label: 'Form 10 - Chilled Water pressure test report with photos and calibration certificate',
      comments: data.formFields.testReportComment7,
    },
    {
      checked: data.formFields.testReportChecklist8,
      label:
        'Form 12 - Chilled Water flushing report with chemical treatment laboratory test result from mall service provider',
      comments: data.formFields.testReportComment8,
    },
    {
      checked: data.formFields.testReportChecklist9,
      label: 'Form 10 - Electrical Megger Test Report with calibaration certificate',
      comments: data.formFields.testReportComment9,
    },
    {
      checked: data.formFields.testReportChecklist10,
      label: 'Form 12 - Electrical permanent power activation report',
      comments: data.formFields.testReportComment10,
    },
    {
      checked: data.formFields.testReportChecklist11,
      label: 'Electrical Live Test Report by mall approved 3rd party Agency',
      comments: data.formFields.testReportComment11,
    },
    {
      checked: data.formFields.testReportChecklist12,
      label: 'Fire Alarm Commissioning Report by mall service provider',
      comments: data.formFields.testReportComment12,
    },
    {
      checked: data.formFields.testReportChecklist13,
      label: 'Fire Alarm Interface Report by mall service provider',
      comments: data.formFields.testReportComment13,
    },
    {
      checked: data.formFields.testReportChecklist14,
      label: 'CHW and Air balancing Test Report by mall approved 3rd Party Agency',
      comments: data.formFields.testReportComment14,
    },
    {
      checked: data.formFields.testReportChecklist15,
      label: 'FAHU T&C report by mall approved 3rd Party Agency',
      comments: data.formFields.testReportComment15,
    },
    {
      checked: data.formFields.testReportChecklist16,
      label: 'Ecology unit T&C report report by mall approved 3rd Party Agency',
      comments: data.formFields.testReportComment16,
    },
    {
      checked: data.formFields.testReportChecklist17,
      label: 'Fire suppression system T&C report by tenant supplier',
      comments: data.formFields.testReportComment17,
    },
    {
      checked: data.formFields.testReportChecklist18,
      label: 'Kitchen hood T&C report by tenant supplier',
      comments: data.formFields.testReportComment18,
    },
    {
      checked: data.formFields.testReportChecklist19,
      label: 'LPG pressure test, T&C report by Civil Defense and Mall approved service provider',
      comments: data.formFields.testReportComment19,
    },
  ];
}

export function getArchAndMep(data: Form18SchemaType): ChecklistItem[] {
  return [
    {
      checked: data.formFields.archSnagChecklist,
      label: 'Architecture Snag list completed',
      comments: data.formFields.archSnagComments,
    },
    {
      checked: data.formFields.mepSnagChecklist,
      label: 'MEP Snag list completed',
      comments: data.formFields.mepSnagComments,
    },
  ];
}

export function getOthers(data: Form18SchemaType): ChecklistItem[] {
  return [
    {
      checked: data.formFields.othersChecklist1,
      label:
        'Full set RDD/Landlord stamped approved Final Architecture Design Details including Façade Structural Report with Structural Consultant&s NOC and Tenant Undertaking Letter along with relevant Fire Rating Certificates of materials used',
      comments: data.formFields.othersChecklistComments1,
    },
    {
      checked: data.formFields.othersChecklist2,
      label: 'Full set RDD/Landlord stamped approved Final MEP Design Details',
      comments: data.formFields.othersChecklistComments2,
    },
    {
      checked: data.formFields.othersChecklist3,
      label: 'As-built Architecture and MEP drawings in PDF and CAD format',
      comments: data.formFields.othersChecklistComments3,
    },
    {
      checked: data.formFields.othersChecklist4,
      label:
        'Annual Maintenance Contract (AMC) copy - Fire Life Safety System from Mall Service Provider (ETECH)',
      comments: data.formFields.othersChecklistComments4,
    },
    {
      checked: data.formFields.othersChecklist5,
      label: 'Annual Maintenance Contract (AMC) copy - LPG from Mall Service Provider (GASCO)',
      comments: data.formFields.othersChecklistComments5,
    },
    {
      checked: data.formFields.othersChecklist6,
      label: 'Clearance of TVR invoices, fees and other charges paid',
      comments: data.formFields.othersChecklistComments6,
    },
  ];
}
