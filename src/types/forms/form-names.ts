import type { IRoles } from '../official/user';

export const FORMFLOW: Record<
  string,
  {
    title: string;
    reviser: IRoles[];
    submitter: IRoles[];
    reviewer?: IRoles[];
    link: (unitId: string, edit: boolean) => string;
    optional?: boolean;
  }
> = {
  '1': {
    title: 'PTLF',
    submitter: ['SMT'],
    reviser: ['SMT'],
    link: (unitId: string, edit: boolean) => `/forms/form01/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '2': {
    title: 'FIT-OUT MILESTONE (FORM 03)',
    submitter: ['SMT'],
    reviser: ['SMT'],
    link: (unitId: string, edit: boolean) => `/forms/form03/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '3': {
    title: 'KICK-OFF MEETING (KOM INVITE)',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) =>
      `/forms/formKOMInvite/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '4': {
    title: 'TENANT NOMINATION ASSIGN TAR (FORM 02)',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    // reviewer: [ "TAR" ],
    link: (unitId: string, edit: boolean) => `/forms/form02A/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '5': {
    title: 'MINUTES OF THE MEETING (MOM)',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    reviewer: ['TAR'],
    link: (unitId: string, edit: boolean) =>
      `/forms/formKOM2/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '6': {
    title: 'TENANT NOMINATION ASSIGN DESIGNER (FORM 02)',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) =>
      `/forms/form02B/${unitId}/${edit ? 'edit' : 'create'}?nominate=designer`,
  },
  '7': {
    title: 'CONCEPT DESIGN (FORM 04)',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['DESIGNER'],
    link: (unitId: string, edit: boolean) => `/forms/form04/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '8': {
    title: 'TENANT VARIATION REQUEST (FORM 07)',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['DELIVERY', 'LEAD'],
    // reviewer: [ "DESIGNER", "CAR", "LEAD"],
    link: (unitId: string, edit: boolean) => `/forms/form07/${unitId}/${edit ? 'edit' : 'create'}`,
    optional: true,
  },
  '9': {
    title: 'ARCH DETAIL DESIGN (FORM 05)',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['DESIGNER'],
    link: (unitId: string, edit: boolean) => `/forms/form05/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '10': {
    title: 'MEP DETAIL DESIGN (FORM 06)',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['MEP'],
    link: (unitId: string, edit: boolean) => `/forms/form06/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '11': {
    title: 'MATERIAL SAMPLE',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['DESIGNER', 'LEAD'],
    link: (unitId: string, edit: boolean) =>
      `/forms/formMaterialSample/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '12': {
    title: 'TENANT NOMINATION CONTRACTOR (FORM 02)',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) =>
      `/forms/form02C/${unitId}/${edit ? 'edit' : 'create'}/?nominate=contractor`,
  },
  '13': {
    title: 'HOARDING GRAPHICS',
    submitter: ['LEAD', 'DELIVERY'],
    reviser: ['LEAD', 'DELIVERY'],
    link: (unitId: string, edit: boolean) => `/forms/formHGP/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '14': {
    title: 'CIVIL DEFENSE DRAWING',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) =>
      `/forms/formCivilDefenseDrawing/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '15': {
    title: 'PRE-MOBILIZATION REQUIREMENTS (FORM 09)',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/form09/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '16': {
    title: 'JOINT INSPECTION FOR SITE HANDOVER ( FORM 08)',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    reviewer: ['TAR'],
    link: (unitId: string, edit: boolean) => `/forms/form08/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '17': {
    title: 'NOC FOR TENANT MOBILIZATION ( FORM 09a)',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    reviewer: ['TAR'],
    link: (unitId: string, edit: boolean) => `/forms/form09A/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '18': {
    title: 'HOARDING INSTALLATION',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/formHGI/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '19': {
    title: 'WORK INSPECTION (FORM 10)',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/form10/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '20': {
    title: 'Civil Defense NOC',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) =>
      `/forms/formCivilDefense/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '21': {
    title: 'Ceiling Closure Inspection',
    submitter: ['LEAD', 'DELIVERY'],
    reviser: ['LEAD', 'DELIVERY'],
    reviewer: ['TAR'],
    link: (unitId: string, edit: boolean) => `/forms/form11/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '22': {
    title: 'Service Connection Request',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/form12/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '23': {
    title: 'MEP Inspection Report',
    submitter: ['MEP'],
    reviser: ['MEP'],
    reviewer: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/form14/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '24': {
    title: 'ARCH Inspection Report',
    submitter: ['DESIGNER'],
    reviser: ['DESIGNER'],
    reviewer: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/form15/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '25': {
    title: 'Authority Certificates',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) =>
      `/forms/formAuthorityCompletionCertificates/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '26': {
    title: 'Arch Final Snag List (Form 16)',
    submitter: ['DESIGNER'],
    reviser: ['DESIGNER'],
    reviewer: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/form16/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '27': {
    title: 'MEP Final Snag List',
    submitter: ['MEP'],
    reviser: ['MEP'],
    reviewer: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/form17/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '28': {
    title: 'Close-out Documents',
    submitter: ['TAR'],
    reviser: ['TAR'],
    reviewer: ['LEAD', 'DELIVERY'],
    link: (unitId: string, edit: boolean) => `/forms/form18/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '29': {
    title: 'Tenant Merchandise',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) =>
      `/forms/formTenantMerchandise/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '30': {
    title: 'Permission to Trade',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/form19/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '31': {
    title: 'Hoarding Removal',
    submitter: ['DELIVERY', 'LEAD'],
    reviser: ['DELIVERY', 'LEAD'],
    link: (unitId: string, edit: boolean) => `/forms/formHGR/${unitId}/${edit ? 'edit' : 'create'}`,
  },
  '32': {
    title: 'DEFAULT NOTICE',
    submitter: ['LEAD', 'DESIGNER'],
    reviser: ['LEAD', 'DESIGNER'],
    reviewer: ['TAR'],
    link: (unitId: string, edit: boolean) => `/forms/form13/${unitId}/${edit ? 'edit' : 'create'}`,
  },
} as const;

export const STATUSNAMES = {
  '0': 'Save as Draft',
  '1': 'Submitted',
  '2': 'AWC',
  '3': 'Revise and resubmit',
  '4': 'Incomplete',
  '5': 'Under Review',
  '6': 'In Progress',
  '7': 'Not Started',
} as const;
export type IStatusNames = keyof typeof STATUSNAMES;
