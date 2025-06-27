import { IForm06 } from 'src/types/forms/form06';

interface ChecklistItem {
  checked: boolean;
  label: string;
}

export function getDrawingChecklist(data: IForm06): ChecklistItem[] {
  return [
    {
      checked: data.formFields.checklist1,
      label: '1 Set of all drawings soft copy in PDF format',
    },
    {
      checked: data.formFields.checklist2,
      label: '1 Set of Arch. Drawings',
    },
    {
      checked: data.formFields.checklist3,
      label: 'All Drawings are fully dimensioned (metric) with grid lines',
    },
    {
      checked: data.formFields.checklist4,
      label: 'Line shops and restaurants use: 1/50 scale',
    },
    {
      checked: data.formFields.checklist5,
      label: 'Anchors and mini-majors : 1/100 scale',
    },
    {
      checked: data.formFields.checklist6,
      label: 'Drawings are clearly referenced',
    },
  ];
}

export function getCommonDrawingsChecklist(data: IForm06): ChecklistItem[] {
    return [
      {
        checked: data.formFields.checklist7,
        label: 'Coordinated Reflected Ceiling Layout (incl. all above ceiling layout)',
      },
      {
        checked: data.formFields.checklist8,
        label: 'Small Power Layout*',
      },
      {
        checked: data.formFields.checklist9,
        label: 'Lighting layout*',
      },
      {
        checked: data.formFields.checklist10,
        label: 'Power Load Distribution Schedule*',
      },
      {
        checked: data.formFields.checklist11,
        label: 'Power Single Line diagram*',
      },
      {
        checked: data.formFields.checklist12,
        label: 'Emergency Lighting Layout*',
      },
      {
        checked: data.formFields.checklist13,
        label: 'Telephone and Data layout *',
      },
      {
        checked: data.formFields.checklist14,
        label: 'Fire Alarm Layout - below & above ceiling*',
      },
      {
        checked: data.formFields.checklist15,
        label: 'Fire alarm schematic',
      },
      {
        checked: data.formFields.checklist16,
        label: 'Firefighting Layout - below & above ceiling *',
      },
      {
        checked: data.formFields.checklist17,
        label: 'HVAC Layout* including FCU/AHU chilled water ducting',
      },
      {
        checked: data.formFields.checklist18,
        label: 'Heat Load Calculation*',
      },
      {
        checked: data.formFields.checklist19,
        label: 'Water Piping layout*',
      },
      {
        checked: data.formFields.checklist20,
        label: 'Drainage Piping layout*',
      },
      {
        checked: data.formFields.checklist21,
        label: 'Others',
      },
      {
        checked: data.formFields.checklist22,
        label: 'TVR (Form 07)* (if any)',
      },
    ];
  }

  export function getFBCafeUnitsChecklist(data: IForm06): ChecklistItem[] {
    return [
      {
        checked: data.formFields.checklist23,
        label: 'Heat Load for kitchen*',
      },
      {
        checked: data.formFields.checklist24,
        label: 'Kitchen hood drawing and calculations*',
      },
      {
        checked: data.formFields.checklist25,
        label: 'Ventilation layout*',
      },
      {
        checked: data.formFields.checklist26,
        label: 'Ventilation Schematic Diagram*',
      },
      {
        checked: data.formFields.checklist27,
        label: 'Kitchen hood fire suppression system layout*',
      },
      {
        checked: data.formFields.checklist28,
        label: 'LPG Piping distribution layout*',
      },
      {
        checked: data.formFields.checklist29,
        label: 'Kitchen equipment layout*',
      },
    ];
  }

  export function getRoofAccessChecklist(data: IForm06): ChecklistItem[] {
    return [
      {
        checked: data.formFields.checklist30,
        label: 'Chilled water piping layout inside unit *',
      },
      {
        checked: data.formFields.checklist31,
        label: 'Essential Power/ Central Battery system Layout*',
      },
      {
        checked: data.formFields.checklist32,
        label: 'Roof small power layout*',
      },
      {
        checked: data.formFields.checklist33,
        label: 'Roof HVAC Layout* (ducting and chilled water)',
      },
      {
        checked: data.formFields.checklist34,
        label: 'Smoke extract distribution layout*',
      },
      {
        checked: data.formFields.checklist35,
        label: 'Security/CCTV/PAVA System Layout',
      },
      {
        checked: data.formFields.checklist36,
        label: 'HVAC Equipment selections*',
      },
      {
        checked: data.formFields.checklist37,
        label: 'Electrical Equipment technical details',
      },
      {
        checked: data.formFields.checklist38,
        label: 'Firefighting Equipment technical specs submissions',
      },
      {
        checked: data.formFields.checklist39,
        label: 'Fire Alarm Equipment technical specs submissions*',
      },
      {
        checked: data.formFields.checklist40,
        label: 'Others',
      },
    ];
  }