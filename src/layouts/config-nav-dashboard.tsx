import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { SvgColor } from 'src/components/svg-color';
import { title } from 'process';
import { Subheader } from 'src/components/nav-section';

// ----------------------------------------------------------------------

const icon = (name: string) => (
  <SvgColor src={`${CONFIG.site.basePath}/assets/icons/navbar/${name}.svg`} />
);

const ICONS = {
  home: icon('ic-home'),
  job: icon('ic-job'),
  blog: icon('ic-blog'),
  chat: icon('ic-chat'),
  mail: icon('ic-mail'),
  user: icon('ic-user'),
  file: icon('ic-file'),
  lock: icon('ic-lock'),
  tour: icon('ic-tour'),
  order: icon('ic-order'),
  label: icon('ic-label'),
  blank: icon('ic-blank'),
  kanban: icon('ic-kanban'),
  folder: icon('ic-folder'),
  course: icon('ic-course'),
  banking: icon('ic-banking'),
  booking: icon('ic-booking'),
  invoice: icon('ic-invoice'),
  product: icon('ic-product'),
  calendar: icon('ic-calendar'),
  disabled: icon('ic-disabled'),
  external: icon('ic-external'),
  menuItem: icon('ic-menu-item'),
  ecommerce: icon('ic-ecommerce'),
  analytics: icon('ic-analytics'),
  dashboard: icon('ic-dashboard'),
  parameter: icon('ic-parameter'),
  rddMasterTracker: icon('ic-rddMasterTracker'),
  rddNotes: icon('ic-rddNotes'),
  rddTicket: icon('ic-rddTicket'),
  rddSetup_option1: icon('ic-rddSetup-option1'),
  rddSetup_option2: icon('ic-rddSetup-option2'),
  rddUser: icon('ic-rddUser'),
  rddCompanies: icon('ic-rddCompanies'),
  rddFileManagement: icon('ic-rddFileManagement'),
  rddFileManagement2: icon('ic-rddFileManagement2'),
  rddFileManagement3: icon('ic-rddFileManagement3'),
  rddUnits: icon('ic-rddUnits'),
};

// ----------------------------------------------------------------------

export const navData = [
  /**
   * Overview
   */
  {
    subheader: 'Overview',
    items: [
      { title: 'Dashboard', path: paths.dashboard.root, icon: ICONS.home },
      { title: 'Master Tracker', path: '/report/masterTracker', icon: ICONS.rddMasterTracker },
      {
        title: 'Notes',
        path: paths.dashboard.notes.root,
        icon: ICONS.rddNotes,
      },
      {
        title: 'Tickets',
        path: paths.dashboard.tickets.root,
        icon: ICONS.rddTicket,
      },
    ],
  },

  /**
   * Forms
   */
  // {
  //   subheader: 'Forms',
  //   items: [
  //     {
  //       title: 'Forms',
  //       path: paths.dashboard.forms.root,
  //       icon: ICONS.file,
  //       children: [
  //         { title: 'Form01', path: paths.form.form01.new('UNIT%2301') },
  //         { title: 'Form02', path: paths.form.form02.new('UNIT%2301') },
  //         { title: 'Form03', path: paths.form.form03.new('UNIT%2301') },
  //         { title: 'Form04', path: paths.form.form04.new('UNIT%2301') },
  //         { title: 'Form05', path: paths.form.form05.new('UNIT%2301') },
  //         // { title: 'Form05A', path: paths.form.form05A.new('UNIT%2301') },
  //         { title: 'Form06', path: paths.form.form06.new('UNIT%2301') },
  //         { title: 'Form07', path: paths.form.form07.new('UNIT%2301') },
  //         { title: 'Form08', path: paths.form.form08.new('UNIT%2301') },
  //         { title: 'Form09', path: paths.form.form09.new('UNIT%2301') },
  //         { title: 'Form09A', path: paths.form.form09A.new('UNIT%2301') },
  //         { title: 'Form10', path: paths.form.form10.new('UNIT%2301') },
  //         { title: 'Form11', path: paths.form.form11.new('UNIT%2301') },
  //         { title: 'Form12', path: paths.form.form12.new('UNIT%2301') },
  //         { title: 'Form13', path: paths.form.form13.new('UNIT%2301') },
  //         { title: 'Form14', path: paths.form.form14.new('UNIT%2301') },
  //         { title: 'Form15', path: paths.form.form15.new('UNIT%2301') },
  //         { title: 'Form16', path: paths.form.form16.new('UNIT%2301') },
  //         { title: 'Form17', path: paths.form.form17.new('UNIT%2301') },
  //         { title: 'Form18', path: paths.form.form18.new('UNIT%2301') },
  //         { title: 'Form19', path: paths.form.form19.new('UNIT%2301') },
  //         { title: 'FormKOM', path: paths.form.formKOM.new('UNIT%2301') },
  //         { title: 'FormKOM2', path: paths.form.formKOM2.new('UNIT%2301') },
  //         { title: 'Material Sample', path: paths.form.formMaterialSample.new('UNIT%2301') },
  //         { title: 'Hoarding Graphics and Payment', path: paths.form.formHGP.new('UNIT%2301') },
  //         { title: 'Hoarding Graphics Installation', path: paths.form.formHGI.new('UNIT%2301') },
  //         { title: 'Hoarding Graphics Removal', path: paths.form.formHGR.new('UNIT%2301') },
  //         { title: 'Tenant Merchandise', path: paths.form.formTenantMerchandise.new('UNIT%2301') },
  //         {
  //           title: 'Civil Defense Drawing',
  //           path: paths.form.formCivilDefenseDrawing.new('UNIT%2301'),
  //         },
  //         {
  //           title: 'Authority Completion Certificates',
  //           path: paths.form.formAuthorityCompletionCertificates.new('UNIT%2301'),
  //         },
  //         { title: 'Civin Defense NOC', path: paths.form.formCivilDefense.new('UNIT%2301') },
  //         { title: 'FormKOMInvite', path: paths.form.formKOMInvite.new('UNIT%2301') },
  //       ],
  //     },
  //   ],
  // },
  /**
   * Admin
   */
  {
    subheader: 'Admin',
    items: [
      {
        title: 'Units',
        path: paths.dashboard.units.root,
        icon: ICONS.rddUnits,
      },
      // {
      //   title: 'Tenants',
      //   path: paths.dashboard.tenants.root,
      //   icon: ICONS.file,
      // },
      {
        title: 'Users',
        path: paths.dashboard.user.root,
        icon: ICONS.rddUser,
      },
      {
        title: 'Companies',
        path: paths.dashboard.company.root,
        icon: ICONS.rddCompanies,
      },
      {
        title: 'Categories',
        path: paths.dashboard.category.root,
        icon: ICONS.file,
      },
      {
        title: 'File Management',
        path: paths.dashboard.files.root,
        icon: ICONS.rddFileManagement3,
      },
    ],
  },
  /**
   * Setup
   */
  {
    subheader: 'Setup',
    items: [
      {
        title: 'Client Setup',
        path: paths.dashboard.clientSetup.root,
        icon: ICONS.rddSetup_option1,
      },
    ],
  },

  ///**
  // /**
  //  * Management
  //  */
  // {
  //   subheader: 'Admin',
  //   items: [
  //     {
  //       title: 'User',
  //       path: paths.dashboard.user.root,
  //       icon: ICONS.user,
  //       children: [
  //         { title: 'Profile', path: paths.dashboard.user.root },
  //         { title: 'Cards', path: paths.dashboard.user.cards },
  //         { title: 'List', path: paths.dashboard.user.list },
  //         { title: 'Create', path: paths.dashboard.user.new },
  //         { title: 'Edit', path: paths.dashboard.user.demo.edit },
  //         { title: 'Account', path: paths.dashboard.user.account },
  //       ],
  //     },
  //     { title: 'File manager', path: paths.dashboard.fileManager, icon: ICONS.folder },
  //     { title: 'Calendar', path: paths.dashboard.calendar, icon: ICONS.calendar },
  //   ],
  // },
  /**
   * Item State
   */
];

export const getFilteredNavData = (isAdmin: boolean) => {
  return navData.filter((group) => {
    // Remove the "Admin" group if the user is an admin
    if (isAdmin && group.subheader === 'Admin') {
      return false;
    }
    return true;
  });
};
