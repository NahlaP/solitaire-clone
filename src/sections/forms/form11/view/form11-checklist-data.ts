import { IForm11 } from 'src/types/forms/form11';

interface ChecklistItem {
  checked: boolean;
  label: string;
  comment?: string;
}

export function getGeneralChecklist(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.generalChecklist1,
      label:
        '1. Access platform for the land lord services (FF supervisory valve, IFU, CHW.Stub-out, Ceiling void detectors, Fire dampers, Power Isolator, ONTC, etc), FCU/AHU filter & Valve pacakge, Power Isolators, Fire dampers, Water heater, Ecology unit, FAHU, VAVs, Control Panels, etc.',
      comment: data.formFields.generalComments1,
    },
    {
      checked: data.formFields.generalChecklist2,
      label:
        '2. Identification tags provided for all systems / services with flow direction (If applicable)',
      comment: data.formFields.generalComments2,
    },
    {
      checked: data.formFields.generalChecklist3,
      label:
        '3. Tenant MEP design consultant confirmation that all installation are in accordance to tenant design intent.',
      comment: data.formFields.generalComments3,
    },
    {
      checked: data.formFields.generalChecklist4,
      label: '4. Above ceiling condition, cleanliness, wall & slab gap sealed',
      comment: data.formFields.generalComments4,
    },
    {
      checked: data.formFields.generalChecklist5,
      label: '5. Ceiling grids installed',
      comment: data.formFields.generalComments5,
    },
  ];
}

export function getPowerAndLightingChecklist1(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.powerAndLightingChecklist1,
      label: '1. Existing emergency lights not damaged or altered',
      comment: data.formFields.powerAndLightingComments1,
    },
    {
      checked: data.formFields.powerAndLightingChecklist2,
      label:
        '2. Containment from Base Build Isolator to Tenant SMDB/DB i.e cable try/trunking, EMT conduits',
      comment: data.formFields.powerAndLightingComments2,
    },
    {
      checked: data.formFields.powerAndLightingChecklist3,
      label: '3. Cable termination from mall Isolator to Tenant SMDB/DB',
      comment: data.formFields.powerAndLightingComments3,
    },
    {
      checked: data.formFields.powerAndLightingChecklist4,
      label:
        '4. Containment & cabling to power points, lighting, EM light - EMT conduits with flexible mettalic conduits (if applicable)',
      comment: data.formFields.powerAndLightingComments4,
    },
  ];
}

export function getPowerAndLightingChecklist2(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.powerAndLightingChecklist5,
      label: '5. Isolator provided for FCU/AHU/FAHU/Equipment',
      comment: data.formFields.powerAndLightingComments5,
    },
    {
      checked: data.formFields.powerAndLightingChecklist6,
      label:
        '6. Plug in type ceiling roses are used, dropped at just above ceiling (not fixed to soffit) for lighting',
      comment: data.formFields.powerAndLightingComments6,
    },
    {
      checked: data.formFields.powerAndLightingChecklist7,
      label: '7. Provision of isolator for signage (with timer)',
      comment: data.formFields.powerAndLightingComments7,
    },
    {
      checked: data.formFields.powerAndLightingChecklist8,
      label: '8. LSF cables/wires used for power cabling',
      comment: data.formFields.powerAndLightingComments8,
    },
    {
      checked: data.formFields.powerAndLightingChecklist9,
      label: '9. FP cables/wires used for emergency lighting cabling',
      comment: data.formFields.powerAndLightingComments9,
    },
    {
      checked: data.formFields.powerAndLightingChecklist10,
      label: '10. Heat resistant cables used for light fixtures (105 degrees)',
      comment: data.formFields.powerAndLightingComments10,
    },
    {
      checked: data.formFields.powerAndLightingChecklist11,
      label:
        '11. Approved make of Transformers Used and mounted on Inverted cable tray for proper ventilation',
      comment: data.formFields.powerAndLightingComments11,
    },
    {
      checked: data.formFields.powerAndLightingChecklist12,
      label: '12. LED strip light transformers located at accessible location',
      comment: data.formFields.powerAndLightingComments12,
    },
    {
      checked: data.formFields.powerAndLightingChecklist13,
      label:
        '13. Monitoring panel for emergency lighting system used. Location as per approved Civil Defence drawings.',
      comment: data.formFields.powerAndLightingComments13,
    },
    {
      checked: data.formFields.powerAndLightingChecklist14,
      label: '14. EM/EX Light Fixtures with 3 Hrs Battery Pack',
      comment: data.formFields.powerAndLightingComments14,
    },
    {
      checked: data.formFields.powerAndLightingChecklist15,
      label: '15. EM/EX Light Fixtures location as per approved Civil defence drawings.',
      comment: data.formFields.powerAndLightingComments15,
    },
  ];
}

export function getFireAlarmChecklist1(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireAlarmChecklist1,
      label: '1. Existing mall smoke detectors not damaged or altered',
      comment: data.formFields.fireAlarmComments1,
    },
    {
      checked: data.formFields.fireAlarmChecklist2,
      label: '2. FP cable drop down for remote LED indicator for mall void detectors',
      comment: data.formFields.fireAlarmComments2,
    },
    {
      checked: data.formFields.fireAlarmChecklist3,
      label:
        '3. Smoke Detectors below ceiling - Qty/Location/Installation as per Civil Defense approved drawing',
      comment: data.formFields.fireAlarmComments3,
    },
    {
      checked: data.formFields.fireAlarmChecklist4,
      label: '4. BGU/Flasher/ Hooter - Acceptable Location/Installation - Entrance & Exits',
      comment: data.formFields.fireAlarmComments4,
    },
  ];
}

export function getFireAlarmChecklist2(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireAlarmChecklist5,
      label: '5. FACP location shall be near to the Exit / Entrance',
      comment: data.formFields.fireAlarmComments5,
    },
    {
      checked: data.formFields.fireAlarmChecklist6,
      label:
        '6. Smoke detectors provided in show windows, fitting rooms and based on ceiling profiles',
      comment: data.formFields.fireAlarmComments6,
    },
    {
      checked: data.formFields.fireAlarmChecklist7,
      label: '7. Heat detectors installed in hot kitchen area, Steam and sauna areas',
      comment: data.formFields.fireAlarmComments7,
    },
    {
      checked: data.formFields.fireAlarmChecklist8,
      label:
        '8. Interface with Ceiling mounted Smoke/Heat Detectors, Manual Call Point, Sounder, FCUs, Firefighting Supervisory Valve, IFUs (Interface unit), FAHU & Ecology unit, Fire suppression, Access control system, LPG panel, Smoke curtains, Roller shutter, Mall FACP, etc.',
      comment: data.formFields.fireAlarmComments8,
    },
    {
      checked: data.formFields.fireAlarmChecklist9,
      label:
        '9. All cooking appliances below the kitchen hood that requires power point provisions such as salamander, and all other cooking appliance - Interface',
      comment: data.formFields.fireAlarmComments9,
    },
    {
      checked: data.formFields.fireAlarmChecklist10,
      label: '10. Music system interface with mall IFUs - control module',
      comment: data.formFields.fireAlarmComments10,
    },
    {
      checked: data.formFields.fireAlarmChecklist11,
      label: '11. Fire resistant cables & EMT conduits installed',
      comment: data.formFields.fireAlarmComments11,
    },
    {
      checked: data.formFields.fireAlarmChecklist12,
      label:
        '12. Verify wire sizes: 1.5mm for Fire alarm detectors looping. 2.5mm for Speakers. 2.5mm for Emergency lighting (Fire rated White color).',
      comment: data.formFields.fireAlarmComments12,
    },
    {
      checked: data.formFields.fireAlarmChecklist13,
      label: '13. Existing ceiling void detector covers removed',
      comment: data.formFields.fireAlarmComments13,
    },
  ];
}

export function getCommunicationsChecklist(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.communicationsChecklist1,
      label: '1. Junction Box secured and properly wired',
      comment: data.formFields.communicationsComments1,
    },
    {
      checked: data.formFields.communicationsChecklist2,
      label: '2. Telephone Points - Proper Containment Provided',
      comment: data.formFields.communicationsComments2,
    },
    {
      checked: data.formFields.communicationsChecklist3,
      label: '3. Telephone Points - Proper Cabling Provided',
      comment: data.formFields.communicationsComments3,
    },
    {
      checked: data.formFields.communicationsChecklist4,
      label:
        '4. Location of CCTV, Speakers, Telephone, DATA & WiFi points provided as per approved drawings',
      comment: data.formFields.communicationsComments4,
    },
    {
      checked: data.formFields.communicationsChecklist5,
      label: '5. CCTVs should not be focus on Change rooms',
      comment: data.formFields.communicationsComments5,
    },
    {
      checked: data.formFields.communicationsChecklist6,
      label:
        '6. Speakers at BOH areas are provided and BGM system is compatible with Building Voice and Evacution system.',
      comment: data.formFields.communicationsComments6,
    },
  ];
}

export function getFireFightingSystemChecklist(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireFightingSystemChecklist1,
      label: '1. Pipe sizes, sprinkler head locations are as per Civil Defence approved drawing.',
      comment: data.formFields.fireFightingSystemComments1,
    },
    {
      checked: data.formFields.fireFightingSystemChecklist2,
      label:
        '2. Sprinkler heads provided in show windows, fittings rooms and based on ceiling profiles',
      comment: data.formFields.fireFightingSystemComments2,
    },
    {
      checked: data.formFields.fireFightingSystemChecklist3,
      label: '3. Sprinkler heads are installed and pressure tested at 12 bar',
      comment: data.formFields.fireFightingSystemComments3,
    },
    {
      checked: data.formFields.fireFightingSystemChecklist4,
      label: '4. Piping and location of the fire hose cabinet as per CD approved drawing.',
      comment: data.formFields.fireFightingSystemComments4,
    },
    {
      checked: data.formFields.fireFightingSystemChecklist5,
      label: '5. Drain pipe and valve provided',
      comment: data.formFields.fireFightingSystemComments5,
    },
  ];
}

export function getHvacChecklist1(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.hvacChecklist1,
      label: '1. FCU supply and installation as per approved technical submission drawing.',
      comment: data.formFields.hvacComments1,
    },
    {
      checked: data.formFields.hvacChecklist2,
      label:
        '2. Vibration Isolator springs, Lock nuts provided for FCU/FAHU/AHU & Ecology unit supports.',
      comment: data.formFields.hvacComments2,
    },
    {
      checked: data.formFields.hvacChecklist3,
      label: '3. Flexi duct length < 1200 MM',
      comment: data.formFields.hvacComments3,
    },
    {
      checked: data.formFields.hvacChecklist4,
      label: '4. VCDs are installed at duct branches',
      comment: data.formFields.hvacComments4,
    },
    {
      checked: data.formFields.hvacChecklist5,
      label:
        '5. Fire rated duct used for smoke extract duct and provided as per CD approved layout',
      comment: data.formFields.hvacComments5,
    },
    {
      checked: data.formFields.hvacChecklist6,
      label: '6. Thermostat cable dropped / provided',
      comment: data.formFields.hvacComments6,
    },
    {
      checked: data.formFields.hvacChecklist7,
      label: '7. Duct insulation thickness checked (Fibre glass : 40 mm and Elastomeric : 25 mm)*',
      comment: data.formFields.hvacComments7,
    },
    {
      checked: data.formFields.hvacChecklist8,
      label: '8. Chilled water piping work completion (valves and accessories pressure tested)',
      comment: data.formFields.hvacComments8,
    },
    {
      checked: data.formFields.hvacChecklist9,
      label:
        '9. Chilled water piping pressure tested at 14 bar, flushing and chemical dosing completed',
      comment: data.formFields.hvacComments9,
    },
  ];
}

export function getHvacChecklist2(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.hvacChecklist10,
      label:
        '10. Condensate piping is provided for chilled water, tap with building CDP line/stubout',
      comment: data.formFields.hvacComments10,
    },
    {
      checked: data.formFields.hvacChecklist11,
      label: '11. SS duct provided for Kitchen extract duct',
      comment: data.formFields.hvacComments11,
    },
    {
      checked: data.formFields.hvacChecklist12,
      label:
        '12. Rigid duct connected to the hood spigots (No flexible duct acceptable)* with vibration pads/vibration isolation',
      comment: data.formFields.hvacComments12,
    },
    {
      checked: data.formFields.hvacChecklist13,
      label:
        '13. Kitchen hood supported with C channel frame ( not threaded rod)* with vibration pads/ vibration isolation',
      comment: data.formFields.hvacComments13,
    },
    {
      checked: data.formFields.hvacChecklist14,
      label: '14. KMAU and Ecology unit model & location followed as per approved submittals',
      comment: data.formFields.hvacComments14,
    },
  ];
}

export function getWaterSupplyChecklist(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.waterSupplyChecklist1,
      label: '1. Water supply piping provided as per approved drawings. No PEX pipe drops allowed',
      comment: data.formFields.waterSupplyComments1,
    },
    {
      checked: data.formFields.waterSupplyChecklist2,
      label: '2. Water hammer arrestor provided',
      comment: data.formFields.waterSupplyComments2,
    },
    {
      checked: data.formFields.waterSupplyChecklist3,
      label: '3. Isolation valves provided at Water heaters, Filters, RO system, etc.',
      comment: data.formFields.waterSupplyComments3,
    },
    {
      checked: data.formFields.waterSupplyChecklist4,
      label: '4. Water piping pressure tested at 12 bar, flushing and chlorination completed',
      comment: data.formFields.waterSupplyComments4,
    },
  ];
}

export function getTestingCertificatesChecklist(data: IForm11): ChecklistItem[] {
  return [
    {
      checked: data.formFields.testingCertificatesChecklist1,
      label: '1. Test report for fire fighting pressure testing',
      comment: data.formFields.testingCertificatesComments1,
    },
    {
      checked: data.formFields.testingCertificatesChecklist2,
      label: '2. Test report for CHW pressure testing',
      comment: data.formFields.testingCertificatesComments2,
    },
    {
      checked: data.formFields.testingCertificatesChecklist3,
      label: '3. Test report for CHW pressure testing',
      comment: data.formFields.testingCertificatesComments3,
    },
    {
      checked: data.formFields.testingCertificatesChecklist4,
      label: '4. Certificates for anti-theft system from Authority',
      comment: data.formFields.testingCertificatesComments4,
    },
    {
      checked: data.formFields.testingCertificatesChecklist5,
      label: '5. Certificate for 3rd water chlorination report',
      comment: data.formFields.testingCertificatesComments5,
    },
  ];
}
