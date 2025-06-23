import { IForm09 } from 'src/types/forms/form09';

interface ChecklistItem {
  checked: boolean;
  label: string;
}

export function getPreMobilizationRequirementChecklist(data: IForm09): ChecklistItem[] {
  return [
    {
      checked: data.formFields.checklist1,
      label: 'Design Approval',
    },
    {
      checked: data.formFields.checklist2,
      label:
        'Undated Fit-out Security cheque SAR 25K (Line units) / SAR 35K (FB & Units with WD) SAR 50K (Anchor) issued by Main Contractor in the name of AL MARQAB INVESTMENT COMPANY',
    },
    {
      checked: data.formFields.checklist3,
      label:
        'Contractor`s All Risks Insurance with 5M TPL and Workmen`s compensation Certificate Copy',
    },
    {
      checked: data.formFields.checklist4,
      label: 'Temporary Power and Water connection Fees (if applicable)',
    },
    {
      checked: data.formFields.checklist5,
      label: 'Fit-out Work Method Statement and Risks Assessment - MSRA (full scope)',
    },
    {
      checked: data.formFields.checklist6,
      label: 'HSE Safety Induction Certificate',
    },
    {
      checked: data.formFields.checklist7,
      label: 'Contractor`s HSE Plan',
    },
    {
      checked: data.formFields.checklist8,
      label: 'HSE Certified Personel`s Valid ID or Certificate',
    },
    {
      checked: data.formFields.checklist9,
      label: 'Program of Works',
    },
    {
      checked: data.formFields.checklist10,
      label: 'Landlord`s Work Permit Application (Fit-out Work Permit and Hot-work Permit)',
    },
    {
      checked: data.formFields.checklist11,
      label:
        'Municipality/Civil Defense Approved Drawings (Submission Reference No./Proof of Application)',
    },
  ];
}
