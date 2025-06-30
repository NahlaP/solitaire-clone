import { IForm04 } from 'src/types/forms/form04';

interface ChecklistItem {
  checked: boolean;
  label: string;
}

export const checklistItems = [
  {
    name: 'formFields.checklist1',
    label: '1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF',
  },
  { name: 'formFields.checklist2', label: 'All Drawings are fully dimensioned (metric)' },
  { name: 'formFields.checklist3', label: 'All Drawings are fully referenced in English' },
  { name: 'formFields.checklist4', label: 'Line shops and restaurants use: 1/50 scale' },
  { name: 'formFields.checklist5', label: 'Anchors and mini-majors : 1/100 scale' },
  { name: 'formFields.checklist6', label: 'Materials are clearly referenced on drawings' },
  { name: 'formFields.checklist7', label: 'Names of materials manufactures to be included' },
  { name: 'formFields.checklist8', label: 'Photos of actual materials sample to be included' },
  { name: 'formFields.checklist9', label: 'Others - please indicate here:' },
];

export const requiredChecklist = [
  { name: 'formFields.checklist10', label: 'Furniture layout plan with merchandising & services' },
  { name: 'formFields.checklist11', label: 'Flooring Plan' },
  {
    name: 'formFields.checklist12',
    label: 'Reflected Ceiling Plan with lighting and AC Diffuser layout',
  },
  { name: 'formFields.checklist13', label: 'Interior section elevation (at least 2)' },
  { name: 'formFields.checklist14', label: 'Shopfront elevation with SIGNAGE' },
  {
    name: 'formFields.checklist15',
    label: 'Shopfront section (at least 1 through entrance and 1 through window display)',
  },
  {
    name: 'formFields.checklist16',
    label: 'Photos of previous shops or anything that helps explain the concept',
  },
  {
    name: 'formFields.checklist17',
    label: '3D rendered perspective of Shopfront with Signage minimum 3 views',
  },
  {
    name: 'formFields.checklist18',
    label: '3D Interior rendered perspectives with minimum 3 views',
  },
];

export function getChecklistItems(data: IForm04): ChecklistItem[] {
  return [
    {
      checked: data.formFields.checklist1,
      label: '1 Set of all drawings (hard copy) on A3 size & 1 soft copy in PDF',
    },
    { checked: data.formFields.checklist2, label: 'All Drawings are fully dimensioned (metric)' },
    { checked: data.formFields.checklist3, label: 'All Drawings are fully referenced in English' },
    { checked: data.formFields.checklist4, label: 'Line shops and restaurants use: 1/50 scale' },
    { checked: data.formFields.checklist5, label: 'Anchors and mini-majors : 1/100 scale' },
    { checked: data.formFields.checklist6, label: 'Materials are clearly referenced on drawings' },
    {
      checked: data.formFields.checklist7,
      label: 'Names of materials manufactures to be included',
    },
    {
      checked: data.formFields.checklist8,
      label: 'Photos of actual materials sample to be included',
    },
    { checked: data.formFields.checklist9, label: 'Others - please indicate here:' },
  ];
}

export function getRequiredChecklist1(data: IForm04): ChecklistItem[] {
  return [
    {
      checked: data.formFields.checklist10,
      label: 'Furniture layout plan with merchandising & services',
    },
    { checked: data.formFields.checklist11, label: 'Flooring Plan' },
    {
      checked: data.formFields.checklist12,
      label: 'Reflected Ceiling Plan with lighting and AC Diffuser layout',
    },
    { checked: data.formFields.checklist13, label: 'Interior section elevation (at least 2)' },
    { checked: data.formFields.checklist14, label: 'Shopfront elevation with SIGNAGE' },
  ];
}

export function getRequiredChecklist2(data: IForm04): ChecklistItem[] {
  return [
    {
      checked: data.formFields.checklist15,
      label: 'Shopfront section (at least 1 through entrance and 1 through window display)',
    },
    {
      checked: data.formFields.checklist16,
      label: 'Photos of previous shops or anything that helps explain the concept',
    },
    {
      checked: data.formFields.checklist17,
      label: '3D rendered perspective of Shopfront with Signage minimum 3 views',
    },
    {
      checked: data.formFields.checklist18,
      label: '3D Interior rendered perspectives with minimum 3 views',
    },
  ];
}
