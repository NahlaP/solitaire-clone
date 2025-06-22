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

export function getFireSafetyChecklist(data: IForm08): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireSafetyChecklist1,
      label: '1. Fire Alarm IFU',
      comment: data.formFields.fireSafetyComments1,
    },
    {
      checked: data.formFields.fireSafetyChecklist2,
      label: '2. Sprinkler Stub-out with Sealant',
      comment: data.formFields.fireSafetyComments2,
    },
    {
      checked: data.formFields.fireSafetyChecklist3,
      label: '3. Single Layer Upright Sprinkler',
      comment: data.formFields.fireSafetyComments3,
    },
    {
      checked: data.formFields.fireSafetyChecklist4,
      label: '4. Exit Light',
      comment: data.formFields.fireSafetyComments4,
    },
    {
      checked: data.formFields.fireSafetyChecklist5,
      label: '5. Smoke Detectors',
      comment: data.formFields.fireSafetyComments5,
    },
    {
      checked: data.formFields.fireSafetyChecklist6,
      label: '6. Manual Call Point',
      comment: data.formFields.fireSafetyComments6,
    },
    {
      checked: data.formFields.fireSafetyChecklist7,
      label: '7. Fire Alarm Sounder',
      comment: data.formFields.fireSafetyComments7,
    },
    {
      checked: data.formFields.fireSafetyChecklist8,
      label: '8. FHR Stub-out(Anchor Unit Only)',
      comment: data.formFields.fireSafetyComments8,
    },
    {
      checked: data.formFields.fireSafetyChecklist9,
      label: '9. Smoke Extract and Make-Up Air Duct (Anchor unit)',
      comment: data.formFields.fireSafetyComments9,
    },
    {
      checked: data.formFields.fireSafetyChecklist10,
      label: '10. Others:',
      comment: data.formFields.fireSafetyComments10,
    },
  ];
}

export function getMechanicalChecklist(data: IForm08): ChecklistItem[] {
  return [
    {
      checked: data.formFields.mechanicalChecklist1,
      label: '1. CHW Stub-out (BTU Meter for Anchor Unit Only)',
      comment: data.formFields.mechanicalComments1,
    },
    {
      checked: data.formFields.mechanicalChecklist2,
      label: '2. Condensate Drain Stubout with isulation',
      comment: data.formFields.mechanicalComments2,
    },
    {
      checked: data.formFields.mechanicalChecklist3,
      label: '3. Fresh Air and General Exhaust Duct with VCD and Fire Damper',
      comment: data.formFields.mechanicalComments3,
    },
    {
      checked: data.formFields.mechanicalChecklist4,
      label: '4. Kitchen Exhaust and Make-Up Air Duct',
      comment: data.formFields.mechanicalComments4,
    },
    {
      checked: data.formFields.mechanicalChecklist5,
      label: '5. LPG Stub-out',
      comment: data.formFields.mechanicalComments5,
    },
    {
      checked: data.formFields.mechanicalChecklist6,
      label: '6. Others:',
      comment: data.formFields.mechanicalComments6,
    },
  ];
}

export function getElectricalChecklist(data: IForm08): ChecklistItem[] {
  return [
    {
      checked: data.formFields.electricalChecklist1,
      label: '1. TP Isolator',
      comment: data.formFields.electricalComments1,
    },
    {
      checked: data.formFields.electricalChecklist2,
      label: '2. ONTC Box & Cabling(Fibre Optic)',
      comment: data.formFields.electricalComments2,
    },
    {
      checked: data.formFields.electricalChecklist3,
      label: '3. Power & Control Cable Containment for ECU & FAHU(F&B Units)',
      comment: data.formFields.electricalComments3,
    },
    {
      checked: data.formFields.electricalChecklist4,
      label: '4. Essential Power(Anchor Unit)',
      comment: data.formFields.electricalComments4,
    },
    {
      checked: data.formFields.electricalChecklist5,
      label: '5. Others:',
      comment: data.formFields.electricalComments5,
    },
  ];
}

export function getPlumbingChecklist(data: IForm08): ChecklistItem[] {
  return [
    {
      checked: data.formFields.plumbingChecklist1,
      label: '1. Water Supply Stub-out/ Grey Water Supple for Anchor',
      comment: data.formFields.plumbingComments1,
    },
    {
      checked: data.formFields.plumbingChecklist2,
      label: '2. Kitchen Waste Pipe Stub-out',
      comment: data.formFields.plumbingComments2,
    },
    {
      checked: data.formFields.plumbingChecklist3,
      label: '3. Water Pipe Stub-out',
      comment: data.formFields.plumbingComments3,
    },
    {
      checked: data.formFields.plumbingChecklist4,
      label: '4. Soil Pipe Stub-out',
      comment: data.formFields.plumbingComments4,
    },
    {
      checked: data.formFields.plumbingChecklist5,
      label: '5. Vent Pipe Stub-out',
      comment: data.formFields.plumbingComments5,
    },
    {
      checked: data.formFields.plumbingChecklist6,
      label: '6. CDP Stub-out',
      comment: data.formFields.plumbingComments6,
    },
    {
      checked: data.formFields.plumbingChecklist7,
      label: '6. Others:',
      comment: data.formFields.plumbingComments7,
    },
  ];
}

export function getOthersChecklist(data: IForm08): ChecklistItem[] {
  return [
    {
      checked: data.formFields.othersChecklist1,
      label: '1. Hoarding in good condition',
      comment: data.formFields.othersComments1,
    },
    {
      checked: data.formFields.othersChecklist2,
      label: '2. Hoarding Unit key handed over',
      comment: data.formFields.othersComments2,
    },
    {
      checked: data.formFields.othersChecklist3,
      label: '3. Others:',
      comment: data.formFields.othersComments3,
    },
  ];
}
