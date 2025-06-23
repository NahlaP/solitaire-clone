import { IForm11 } from 'src/types/forms/form11';

interface ChecklistItem {
  checked: boolean;
  label: string;
  comment?: string;
}

export function getCivilChecklist(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.civilChecklist1,
      label: '1. Columns',
      comment: data.formFields.civilComments1,
    },
    {
      checked: data.formFields.civilChecklist2,
      label: '2. Demise Pier',
      comment: data.formFields.civilComments2,
    },
    {
      checked: data.formFields.civilChecklist3,
      label: '3. Ceiling; Post-Tension markings',
      comment: data.formFields.civilComments3,
    },
    {
      checked: data.formFields.civilChecklist4,
      label: '4. Flooring; SS Transition Strip At Demise Line',
      comment: data.formFields.civilComments4,
    },
    {
      checked: data.formFields.civilChecklist5,
      label: '5. Expansion Joint Sealed',
      comment: data.formFields.civilComments5,
    },
    {
      checked: data.formFields.civilChecklist6,
      label: '6. Floor, Walls, Ceiling Penetrations Closed; Fire-Stop',
      comment: data.formFields.civilComments6,
    },
    {
      checked: data.formFields.civilChecklist7,
      label: '7. Walls sealed to demising pier shopfront',
      comment: data.formFields.civilComments7,
    },
    {
      checked: data.formFields.civilChecklist8,
      label:
        '8. Establish line of mall bulkhead ceiling frame with gypsum upstand along with shopfront demise line',
      comment: data.formFields.civilComments8,
    },
    {
      checked: data.formFields.civilChecklist9,
      label: '9. Demise wall for cinema screens and branding',
      comment: data.formFields.civilComments9,
    },
    {
      checked: data.formFields.civilChecklist10,
      label: '10. Service Lift',
      comment: data.formFields.civilComments10,
    },
    {
      checked: data.formFields.civilChecklist11,
      label: '11. BOH Service Door and Ironmongery Installed',
      comment: data.formFields.civilComments11,
    },
    {
      checked: data.formFields.civilChecklist12,
      label: '12. Roof Plinth',
      comment: data.formFields.civilComments12,
    },
    {
      checked: data.formFields.civilChecklist13,
      label: '13. Others:',
      comment: data.formFields.civilComments13,
    },
    {
      checked: data.formFields.civilChecklist14,
      label: '14. Others:',
      comment: data.formFields.civilComments14,
    },
    {
      checked: data.formFields.civilChecklist15,
      label: '15. Others:',
      comment: data.formFields.civilComments15,
    },
    {
      checked: data.formFields.civilChecklist16,
      label: '16. Others:',
      comment: data.formFields.civilComments16,
    },
    {
      checked: data.formFields.civilChecklist17,
      label: '17. Others:',
      comment: data.formFields.civilComments17,
    },
    {
      checked: data.formFields.civilChecklist18,
      label: '18. Others:',
      comment: data.formFields.civilComments18,
    },
  ];
}
