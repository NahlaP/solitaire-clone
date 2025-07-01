import { IForm14 } from 'src/types/forms/form14';

interface ChecklistItem {
  checked: boolean;
  label: string;
  comment?: string;
}

export function getFireAlarmsSystemChecklist1(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireAlarmSystemChecklist1,
      label: '1. Remote LED indicators are installed for the (above ceiling ) smoke detector.',
      comment: data.formFields.fireAlarmSystemComments1,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist2,
      label:
        '2. Smoke detectors provided in show windows, fitting rooms and based on ceiling profiles',
      comment: data.formFields.fireAlarmSystemComments2,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist3,
      label: '3. End of resistor / capacitor provided at break glass and sounder circuit',
      comment: data.formFields.fireAlarmSystemComments3,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist4,
      label: '4. Heat Detectors installed in hot kitchen area',
      comment: data.formFields.fireAlarmSystemComments4,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist5,
      label: '5. Fire Alarm interfaced, tested without fault and witnessed',
      comment: data.formFields.fireAlarmSystemComments5,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist6,
      label: '5.1. Smoke detectors and sounder circuit',
      comment: data.formFields.fireAlarmSystemComments6,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist7,
      label: '5.2. PAVA Music System',
      comment: data.formFields.fireAlarmSystemComments7,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist8,
      label: '5.3. Smoke Curtain',
      comment: data.formFields.fireAlarmSystemComments8,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist9,
      label: '5.4. Hood Fire Suppression System',
      comment: data.formFields.fireAlarmSystemComments9,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist10,
      label: '5.5. LPG Gas Panel',
      comment: data.formFields.fireAlarmSystemComments10,
    },
  ];
}

export function getFireAlarmsSystemChecklist2(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireAlarmSystemChecklist11,
      label: '5.6. Zone Control Valve',
      comment: data.formFields.fireAlarmSystemComments11,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist12,
      label: '5.7. Fire signal cable from anchor store FACP through tenant IFU',
      comment: data.formFields.fireAlarmSystemComments12,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist13,
      label: '5.8. HVAC-2 / FAHU, FCU, AC/DB, Smoke Extract Fan, Ecology Unit, etc.',
      comment: data.formFields.fireAlarmSystemComments13,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist14,
      label:
        '6. Fire alarm caused and effect tested without fault, witnessed by MEP Consultant / FM Consultant',
      comment: data.formFields.fireAlarmSystemComments14,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist15,
      label: '7. Tenant Fire alarm panel is easily accesible',
      comment: data.formFields.fireAlarmSystemComments15,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist16,
      label: '8. Maintenance contract provide for fire alarm system submitted',
      comment: data.formFields.fireAlarmSystemComments16,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist17,
      label: '9. Maintenance contract provide for fire alarm system submitted',
      comment: data.formFields.fireAlarmSystemComments17,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist18,
      label: '10. Exit Light & Emergency Light',
      comment: data.formFields.fireAlarmSystemComments18,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist19,
      label: '10.1. Maintained type emergency luminaries',
      comment: data.formFields.fireAlarmSystemComments19,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist20,
      label: '10.2. Exit light provided at BOH egress route',
      comment: data.formFields.fireAlarmSystemComments20,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist21,
      label: '10.3. Single sided non-transparent maintained exit light at shop front',
      comment: data.formFields.fireAlarmSystemComments21,
    },
    {
      checked: data.formFields.fireAlarmSystemChecklist22,
      label:
        '10.4. Sufficient emergency directional exit lights are provided as per unit condition',
      comment: data.formFields.fireAlarmSystemComments22,
    },
  ];
}

export function getFireFightingSystemChecklist1(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireFightingSystemChecklist1,
      label:
        '1. Sprinkler heads provided in show windows, fitting rooms and based on ceiling profiles',
      comment: data.formFields.fireFightingSystemComments1,
    },
    {
      checked: data.formFields.fireFightingSystemChecklist2,
      label:
        '2. Fitting hose cabinet with landing valve installed as per 30 mtr radius ( with fire extinguisher)',
      comment: data.formFields.fireFightingSystemComments2,
    },
    {
      checked: data.formFields.fireFightingSystemChecklist3,
      label: '3. Fire extinguishers are installed as per drawing (C02 and dry powder)',
      comment: data.formFields.fireFightingSystemComments3,
    },
  ];
}

export function getFireFightingSystemChecklist2(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireFightingSystemChecklist4,
      label: '4. Fire blankets are provided as per requirements',
      comment: data.formFields.fireFightingSystemComments4,
    },
    {
      checked: data.formFields.fireFightingSystemChecklist5,
      label: '5. Sprinkler heads are fixed properly',
      comment: data.formFields.fireFightingSystemComments5,
    },
    {
      checked: data.formFields.fireFightingSystemChecklist6,
      label: '6. Sprinkler valve open',
      comment: data.formFields.fireFightingSystemComments6,
    },
    {
      checked: data.formFields.fireFightingSystemChecklist7,
      label: '7. Civil Defense Completion certificate for fit-out',
      comment: data.formFields.fireFightingSystemComments7,
    },
  ];
}

export function getHvacChecklist(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.hvacChecklist1,
      label: '1. All diffusers are fixed',
      comment: data.formFields.hvacComments1,
    },
    {
      checked: data.formFields.hvacChecklist2,
      label: '2. Thermostat fixed and FCU commisioned',
      comment: data.formFields.hvacComments2,
    },
    {
      checked: data.formFields.hvacChecklist3,
      label: '3. FAHU installed, commisioned, tested and balanced',
      comment: data.formFields.hvacComments3,
    },
    {
      checked: data.formFields.hvacChecklist4,
      label: '4. Smoke extract fan installed and commisioned (anchor area≥ 2800 sq. m.)',
      comment: data.formFields.hvacComments4,
    },
    {
      checked: data.formFields.hvacChecklist5,
      label: '5. External/cladding works completed for ducting and chilled water pipe',
      comment: data.formFields.hvacComments5,
    },
    {
      checked: data.formFields.hvacChecklist6,
      label: '6. Roof (riser) penetration closed as per mall requirement.',
      comment: data.formFields.hvacComments6,
    },
    {
      checked: data.formFields.hvacChecklist7,
      label: '7. FAHU condensate drain piping provided at roof level',
      comment: data.formFields.hvacComments7,
    },
    {
      checked: data.formFields.hvacChecklist8,
      label: '8. Chilled water flushing certificate submitted and valve opened',
      comment: data.formFields.hvacComments8,
    },
    {
      checked: data.formFields.hvacChecklist9,
      label: '9. Kitchen hood commisioned (UV lights activation and/or water wash)',
      comment: data.formFields.hvacComments9,
    },
    {
      checked: data.formFields.hvacChecklist10,
      label: '10. Kitchen ventilation balancing is completed, report submitted',
      comment: data.formFields.hvacComments10,
    },
    {
      checked: data.formFields.hvacChecklist11,
      label: '11. Maintenance contract provided for kitchen hood fire suppression system',
      comment: data.formFields.hvacComments11,
    },
  ];
}

export function getPowerAndLightingChecklist(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.powerAndLightingChecklist1,
      label: '1. Meggar test is completed and certificate submitted',
      comment: data.formFields.powerAndLightingComments1,
    },
    {
      checked: data.formFields.powerAndLightingChecklist2,
      label: '2. Floor boxes provided as per SOLITAIRE standard',
      comment: data.formFields.powerAndLightingComments2,
    },
    {
      checked: data.formFields.powerAndLightingChecklist3,
      label: '3. All light fittings and socket are fixed/completed',
      comment: data.formFields.powerAndLightingComments3,
    },
    {
      checked: data.formFields.powerAndLightingChecklist4,
      label:
        '4. Unit is inspected and approved by local electricity / water authority approved certificate submitted',
      comment: data.formFields.powerAndLightingComments4,
    },
    {
      checked: data.formFields.powerAndLightingChecklist5,
      label: '5. IP 65 power sockets used in wet area',
      comment: data.formFields.powerAndLightingComments5,
    },
    {
      checked: data.formFields.powerAndLightingChecklist6,
      label: '6. Power cable should not expose to view and provided with GI flexible conduit',
      comment: data.formFields.powerAndLightingComments6,
    },
    {
      checked: data.formFields.powerAndLightingChecklist7,
      label: '7. DEWA inspection approval certificates',
      comment: data.formFields.powerAndLightingComments7,
    },
    {
      checked: data.formFields.powerAndLightingChecklist8,
      label: '8. Live test certificate and maintenance contract submittal',
      comment: data.formFields.powerAndLightingComments8,
    },
    {
      checked: data.formFields.powerAndLightingChecklist9,
      label: '9. Light fixtures transformer used as per approved MEP Specifications',
      comment: data.formFields.powerAndLightingComments9,
    },
  ];
}

export function getLpgChecklist(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.lpgChecklist1,
      label: '1. Pipe in pipe used for LPG pipe above ceiling',
      comment: data.formFields.lpgComments1,
    },
    {
      checked: data.formFields.lpgChecklist2,
      label: '2. Third party inspection certificate submitted',
      comment: data.formFields.lpgComments2,
    },
    {
      checked: data.formFields.lpgChecklist3,
      label: '3. Civil Defense approved certificate submitted',
      comment: data.formFields.lpgComments3,
    },
    {
      checked: data.formFields.lpgChecklist4,
      label: '4. Copy of contract agreement (gas supply)',
      comment: data.formFields.lpgComments4,
    },
  ];
}

export function getPlumbingAndDrainageChecklist(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.plumbingAndDrainageChecklist1,
      label: '1. Access plate provided for base build floor clean out and manhole(s)',
      comment: data.formFields.plumbingAndDrainageComments1,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist2,
      label: '2. PRV and DCV are provided in line with water meter',
      comment: data.formFields.plumbingAndDrainageComments2,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist3,
      label: '3. Access panel for base build$s vertical drainage pipe',
      comment: data.formFields.plumbingAndDrainageComments3,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist4,
      label: '4. Access panel provided for water meter',
      comment: data.formFields.plumbingAndDrainageComments4,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist5,
      label: '5. Access panel provide for BMS junction box',
      comment: data.formFields.plumbingAndDrainageComments5,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist6,
      label: '6. Chlorination certificate submitted',
      comment: data.formFields.plumbingAndDrainageComments6,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist7,
      label: '7. Automatic dozing under sinc type grease trap provided',
      comment: data.formFields.plumbingAndDrainageComments7,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist8,
      label: '8. Epoxy grout provided in kitchen tiles',
      comment: data.formFields.plumbingAndDrainageComments8,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist9,
      label: '9. Properly sealed around SS chanel / gratings',
      comment: data.formFields.plumbingAndDrainageComments9,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist10,
      label: '10. External area trap installed',
      comment: data.formFields.plumbingAndDrainageComments10,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist11,
      label: '11. Water proofing tank test',
      comment: data.formFields.plumbingAndDrainageComments11,
    },
    {
      checked: data.formFields.plumbingAndDrainageChecklist12,
      label: '12. Drain pipe gravity test',
      comment: data.formFields.plumbingAndDrainageComments12,
    },
  ];
}

export function getGeneralItemsChecklist(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.generalItemsChecklist1,
      label:
        '1. Access panel for Landlord services (FF valve, IFU, water meter, ventilation dampers)',
      comment: data.formFields.generalItemsComments1,
    },
    {
      checked: data.formFields.generalItemsChecklist2,
      label: '2. Access platforn and panel for the fan coil units / AHU / Ecology unit',
      comment: data.formFields.generalItemsComments2,
    },
  ];
}

export function getRoofWorksChecklist(data: IForm14): ChecklistItem[] {
  return [
    {
      checked: data.formFields.roofWorksChecklist1,
      label: '1. Plinth locations as per consultant (WSP) and approved drawings',
      comment: data.formFields.roofWorksComments1,
    },
    {
      checked: data.formFields.roofWorksChecklist2,
      label: '2. Plinth constructed as per consultant (WSP) Details i.e: floating plinth',
      comment: data.formFields.roofWorksComments2,
    },
    {
      checked: data.formFields.roofWorksChecklist3,
      label: '3. Plinth not over-lapping or covering RWP and earth rods.',
      comment: data.formFields.roofWorksComments3,
    },
    {
      checked: data.formFields.roofWorksChecklist4,
      label:
        '4. Load calculations for plinth and HVAC equipment submitted by DM registered consultant in line with slab load provided by consultant.',
      comment: data.formFields.roofWorksComments4,
    },
    {
      checked: data.formFields.roofWorksChecklist5,
      label: '5. Vibrator pad installed on base for HVAC equipments.',
      comment: data.formFields.roofWorksComments5,
    },
    {
      checked: data.formFields.roofWorksChecklist6,
      label: '6. Adequate support installed below ducts',
      comment: data.formFields.roofWorksComments6,
    },
    {
      checked: data.formFields.roofWorksChecklist7,
      label: '7. Dog-house / shafts openings properly sealed and air tight.',
      comment: data.formFields.roofWorksComments7,
    },
    {
      checked: data.formFields.roofWorksChecklist8,
      label: '8. Bird net installed on equipments and at fan ends',
      comment: data.formFields.roofWorksComments8,
    },
    {
      checked: data.formFields.roofWorksChecklist9,
      label: '9. IP 66 sockets and metal conduits installed',
      comment: data.formFields.roofWorksComments9,
    },
    {
      checked: data.formFields.roofWorksChecklist10,
      label: '10. No open or lose cables.',
      comment: data.formFields.roofWorksComments10,
    },
    {
      checked: data.formFields.roofWorksChecklist11,
      label: '11. Insulations and cladding completed on pipes',
      comment: data.formFields.roofWorksComments11,
    },
    {
      checked: data.formFields.roofWorksChecklist12,
      label: '12. Paint touch-up done on Dog-house',
      comment: data.formFields.roofWorksComments12,
    },
    {
      checked: data.formFields.roofWorksChecklist13,
      label: '13. House-keeping completed and no material on Roof by Tenant contractors',
      comment: data.formFields.roofWorksComments13,
    },
  ];
}
