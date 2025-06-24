import { IForm12 } from 'src/types/forms/form12';

interface ChecklistItem {
  checked: boolean;
  label: string;
}

export function getDrainageConnectionChecklist(data: IForm12): ChecklistItem[] {
  return [
    {
      checked: data.formFields.drainageConnectionSubChecklist1,
      label: 'Drainage pipe network photos',
    },
    {
      checked: data.formFields.drainageConnectionSubChecklist2,
      label: 'Gravity and flow test report for 24 hours with time stamped before & after photos',
    },
    {
      checked: data.formFields.drainageConnectionSubChecklist3,
      label: 'Drainage & Water Undertaking letter on Tenant&s letterhead',
    },
  ];
}

export function getWaterSupplyConnectionChecklist(data: IForm12): ChecklistItem[] {
  return [
    {
      checked: data.formFields.waterSupplyConnectionSubChecklist1,
      label: 'Pressure test report @ 10 Bar for 24 hours with time stamped before & after photos',
    },
    {
      checked: data.formFields.waterSupplyConnectionSubChecklist2,
      label: 'Pressure gauge photos',
    },
    {
      checked: data.formFields.waterSupplyConnectionSubChecklist3,
      label: 'Calibration Certificate for Pressure Gauge',
    },
    {
      checked: data.formFields.waterSupplyConnectionSubChecklist4,
      label: 'Chlorination Lab test report / certificate',
    },
  ];
}

export function getEnergisingTenantDBChecklist(data: IForm12): ChecklistItem[] {
  return [
    {
      checked: data.formFields.energisingTenantDBSubChecklist1,
      label: 'Megger/Cold test report',
    },
    {
      checked: data.formFields.energisingTenantDBSubChecklist2,
      label: 'Insulation Resistance and Continuity Test Certificate',
    },
  ];
}

export function getFireAlarmConnectionChecklist(data: IForm12): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireAlarmConnectionSubChecklist1,
      label: 'Fire Alarm Continuity test',
    },
    {
      checked: data.formFields.fireAlarmConnectionSubChecklist2,
      label: 'Programming, testing and commissioning certificate from service provider',
    },
  ];
}

export function getFireFightingChecklist(data: IForm12): ChecklistItem[] {
  return [
    {
      checked: data.formFields.fireFightingSubChecklist1,
      label: 'Pressure test report @ 12 Bar for 24 hours with time stamped before & photos',
    },
    {
      checked: data.formFields.fireFightingSubChecklist2,
      label: 'Calibrations Certificate for Pressure Gauge',
    },
  ];
}

export function getChilledWaterConnectionChecklist(data: IForm12): ChecklistItem[] {
  return [
    {
      checked: data.formFields.chilledWaterConnectionSubChecklist1,
      label: 'Pressure test report @ 14 Bar for 24 hours with time stamped before and after photos',
    },
    {
      checked: data.formFields.chilledWaterConnectionSubChecklist2,
      label: 'Calibration Certificate for Pressure Gauge',
    },
    {
      checked: data.formFields.chilledWaterConnectionSubChecklist3,
      label: 'Chilled Water Network Flushing Analysis Report by LL service provider',
    },
  ];
}

export function getLPGChecklist(data: IForm12): ChecklistItem[] {
  return [
    {
      checked: data.formFields.lpgSubChecklist1,
      label: 'CD Certificate / Mall NOC',
    },
    {
      checked: data.formFields.lpgSubChecklist2,
      label: 'Pressure Test Certificate from 3rd party',
    },
    {
      checked: data.formFields.lpgSubChecklist3,
      label: 'Copy of Tenant lpg supply agreement',
    },
  ];
}
