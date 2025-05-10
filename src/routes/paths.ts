import { paramCase } from 'src/utils/change-case';

import { _id, _postTitles } from 'src/_mock/assets';
import { create } from 'domain';
import { idID } from '@mui/material/locale';

// ----------------------------------------------------------------------

const MOCK_ID = _id[1];

const MOCK_TITLE = _postTitles[2];

const ROOTS = {
  AUTH: '/auth',
  AUTH_DEMO: '/auth-demo',
  DASHBOARD: '/dashboard',
  FORMS: '/forms',
  TICKETS: '/tickets',
  NOTES: '/notes',
  UNITS: '/unit',
  FILES: '/smt-file-management',
  TENANTS: '/tenant',
  SETUP: '/setup'
};

// ----------------------------------------------------------------------

export const paths = {
  comingSoon: '/coming-soon',
  maintenance: '/maintenance',
  pricing: '/pricing',
  payment: '/payment',
  about: '/about-us',
  contact: '/contact-us',
  faqs: '/faqs',
  page403: '/error/403',
  page404: '/error/404',
  page500: '/error/500',
  components: '/components',
  docs: 'https://docs.minimals.cc',
  changelog: 'https://docs.minimals.cc/changelog',
  zoneStore: 'https://mui.com/store/items/zone-landing-page/',
  minimalStore: 'https://mui.com/store/items/minimal-dashboard/',
  freeUI: 'https://mui.com/store/items/minimal-dashboard-free/',
  figma: 'https://www.figma.com/design/cAPz4pYPtQEXivqe11EcDE/%5BPreview%5D-Minimal-Web.v6.0.0',
  product: {
    root: `/product`,
    checkout: `/product/checkout`,
    details: (id: string) => `/product/${id}`,
    demo: { details: `/product/${MOCK_ID}` },
  },
  post: {
    root: `/post`,
    details: (title: string) => `/post/${paramCase(title)}`,
    demo: { details: `/post/${paramCase(MOCK_TITLE)}` },
  },
  // AUTH
  auth: {
    amplify: {
      signIn: `${ROOTS.AUTH}/amplify/sign-in`,
      verify: `${ROOTS.AUTH}/amplify/verify`,
      signUp: `${ROOTS.AUTH}/amplify/sign-up`,
      updatePassword: `${ROOTS.AUTH}/amplify/update-password`,
      resetPassword: `${ROOTS.AUTH}/amplify/reset-password`,
    },
    jwt: {
      signIn: `${ROOTS.AUTH}/jwt/sign-in`,
      signUp: `${ROOTS.AUTH}/jwt/sign-up`,
    },
    firebase: {
      signIn: `${ROOTS.AUTH}/firebase/sign-in`,
      verify: `${ROOTS.AUTH}/firebase/verify`,
      signUp: `${ROOTS.AUTH}/firebase/sign-up`,
      resetPassword: `${ROOTS.AUTH}/firebase/reset-password`,
    },
    auth0: {
      signIn: `${ROOTS.AUTH}/auth0/sign-in`,
    },
    supabase: {
      signIn: `${ROOTS.AUTH}/supabase/sign-in`,
      verify: `${ROOTS.AUTH}/supabase/verify`,
      signUp: `${ROOTS.AUTH}/supabase/sign-up`,
      updatePassword: `${ROOTS.AUTH}/supabase/update-password`,
      resetPassword: `${ROOTS.AUTH}/supabase/reset-password`,
    },
  },
  authDemo: {
    split: {
      signIn: `${ROOTS.AUTH_DEMO}/split/sign-in`,
      signUp: `${ROOTS.AUTH_DEMO}/split/sign-up`,
      resetPassword: `${ROOTS.AUTH_DEMO}/split/reset-password`,
      updatePassword: `${ROOTS.AUTH_DEMO}/split/update-password`,
      verify: `${ROOTS.AUTH_DEMO}/split/verify`,
    },
    centered: {
      signIn: `${ROOTS.AUTH_DEMO}/centered/sign-in`,
      signUp: `${ROOTS.AUTH_DEMO}/centered/sign-up`,
      resetPassword: `${ROOTS.AUTH_DEMO}/centered/reset-password`,
      updatePassword: `${ROOTS.AUTH_DEMO}/centered/update-password`,
      verify: `${ROOTS.AUTH_DEMO}/centered/verify`,
    },
  },
  form: {
    form01: {
      new: (id: string) => `${ROOTS.FORMS}/form01/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form01/${id}/edit`,
      root: `${ROOTS.TICKETS}`,
    },
    form02: {
      new: (id: string) => `${ROOTS.FORMS}/form02/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form02/${id}/edit`,
    },
    form03: {
      new: (id: string) => `${ROOTS.FORMS}/form03/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form03/${id}/edit`,
    },
    form04: {
      new: (id: string) => `${ROOTS.FORMS}/form04/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form04/${id}/edit`,
    },
    form05: {
      new: (id: string) => `${ROOTS.FORMS}/form05/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form05/${id}/edit`,
    },
    form05A: {
      new: (id: string) => `${ROOTS.FORMS}/form05A/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form05A/${id}/edit`,
    },
    form06: {
      new: (id: string) => `${ROOTS.FORMS}/form06/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form06/${id}/edit`,
    },
    form07: {
      new: (id: string) => `${ROOTS.FORMS}/form07/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form07/${id}/edit`,
    },
    form08: {
      new: (id: string) => `${ROOTS.FORMS}/form08/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form08/${id}/edit`,
    },
    form09: {
      new: (id: string) => `${ROOTS.FORMS}/form09/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form09/${id}/edit`,
    },
    form09A: {
      new: (id: string) => `${ROOTS.FORMS}/form09A/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form09A/${id}/edit`,
    },
    form09B: {
      new: (id: string) => `${ROOTS.FORMS}/form09B/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form09B/${id}/edit`,
    },
    form10: {
      new: (id: string) => `${ROOTS.FORMS}/form10/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form10/${id}/edit`,
    },
    form11: {
      new: (id: string) => `${ROOTS.FORMS}/form11/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form11/${id}/edit`,
    },
    form12: {
      new: (id: string) => `${ROOTS.FORMS}/form12/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form12/${id}/edit`,
    },
    form13: {
      new: (id: string) => `${ROOTS.FORMS}/form13/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form13/${id}/edit`,
    },
    form13A: {
      new: (id: string) => `${ROOTS.FORMS}/form13A/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form13A/${id}/edit`,
    },
    form14: {
      new: (id: string) => `${ROOTS.FORMS}/form14/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form14/${id}/edit`,
    },
    form15: {
      new: (id: string) => `${ROOTS.FORMS}/form15/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form15/${id}/edit`,
    },
    form16: {
      new: (id: string) => `${ROOTS.FORMS}/form16/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form16/${id}/edit`,
    },
    form17: {
      new: (id: string) => `${ROOTS.FORMS}/form17/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form17/${id}/edit`,
    },
    form18: {
      new: (id: string) => `${ROOTS.FORMS}/form18/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form18/${id}/edit`,
    },
    form19: {
      new: (id: string) => `${ROOTS.FORMS}/form19/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form19/${id}/edit`,
    },
    form20: {
      new: (id: string) => `${ROOTS.FORMS}/form20/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form20/${id}/edit`,
    },
    form21: {
      new: (id: string) => `${ROOTS.FORMS}/form21/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/form21/${id}/edit`,
    },
    formKOM: {
      new: (id: string) => `${ROOTS.FORMS}/formKOM/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formKOM/${id}/edit`,
    },
    formKOM2: {
      new: (id: string) => `${ROOTS.FORMS}/formKOM2/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formKOM2/${id}/edit`,
    },
    formMaterialSample: {
      new: (id: string) => `${ROOTS.FORMS}/formMaterialSample/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formMaterialSample/${id}/edit`,
    },
    formHGP: {
      new: (id: string) => `${ROOTS.FORMS}/formHGP/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formHGP/${id}/edit`,
    },
    formHGI: {
      new: (id: string) => `${ROOTS.FORMS}/formHGI/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formHGI/${id}/edit`,
    },
    formHGR: {
      new: (id: string) => `${ROOTS.FORMS}/formHGR/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formHGR/${id}/edit`,
    },
    formTenantMerchandise: {
      new: (id: string) => `${ROOTS.FORMS}/formTenantMerchandise/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formTenantMerchandise/${id}/edit`,
    },
    formCivilDefenseDrawing: {
      new: (id: string) => `${ROOTS.FORMS}/formCivilDefenseDrawing/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formCivilDefenseDrawing/${id}/edit`,
    },
    formAuthorityCompletionCertificates: {
      new: (id: string) => `${ROOTS.FORMS}/formAuthorityCompletionCertificates/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formAuthorityCompletionCertificates/${id}/edit`,
    },
    formCivilDefense: {
      new: (id: string) => `${ROOTS.FORMS}/formCivilDefense/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formCivilDefense/${id}/edit`,
    },
    formKOMInvite: {
      new: (id: string) => `${ROOTS.FORMS}/formKOMInvite/${id}/create`,
      edit: (id: string) => `${ROOTS.FORMS}/formKOMInvite/${id}/edit`,
    }
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    mail: `${ROOTS.DASHBOARD}/mail`,
    chat: `${ROOTS.DASHBOARD}/chat`,
    blank: `${ROOTS.DASHBOARD}/blank`,
    kanban: `${ROOTS.DASHBOARD}/kanban`,
    calendar: `${ROOTS.DASHBOARD}/calendar`,
    fileManager: `${ROOTS.DASHBOARD}/file-manager`,
    permission: `${ROOTS.DASHBOARD}/permission`,
    general: {
      app: `${ROOTS.DASHBOARD}/app`,
      ecommerce: `${ROOTS.DASHBOARD}/ecommerce`,
      analytics: `${ROOTS.DASHBOARD}/analytics`,
      banking: `${ROOTS.DASHBOARD}/banking`,
      booking: `${ROOTS.DASHBOARD}/booking`,
      file: `${ROOTS.DASHBOARD}/file`,
      course: `${ROOTS.DASHBOARD}/course`,
    },
    forms: {
      root: `${ROOTS.DASHBOARD}/forms`,
    },
    tickets: {
      root: `${ROOTS.TICKETS}`,
    },
    ticketsSMT: {
      root: `${ROOTS.TICKETS}/ticketSMT`,
    },
    notes: {
      root: `${ROOTS.NOTES}/notes`
    },
    units: {
      root: `${ROOTS.UNITS}`,
      new: `${ROOTS.UNITS}`,
    },
    tenants: {
      root: `${ROOTS.TENANTS}/tenant`,
    },
    company: {
      root: `/company`
    },
    category: {
      root: "/category",
    },
    files: {
      root: `${ROOTS.FILES}/files`,
    },
    clientSetup: {
      root: `${ROOTS.SETUP}/client`,
    },

    user: {
      root: `/user`,
      new: `${ROOTS.DASHBOARD}/user/new`,
      list: `${ROOTS.DASHBOARD}/user/list`,
      cards: `${ROOTS.DASHBOARD}/user/cards`,
      profile: `${ROOTS.DASHBOARD}/user/profile`,
      account: `${ROOTS.DASHBOARD}/user/account`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/user/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/user/${MOCK_ID}/edit`,
      },
    },
    product: {
      root: `${ROOTS.DASHBOARD}/product`,
      new: `${ROOTS.DASHBOARD}/product/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/product/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/product/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/product/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/product/${MOCK_ID}/edit`,
      },
    },
    invoice: {
      root: `${ROOTS.DASHBOARD}/invoice`,
      new: `${ROOTS.DASHBOARD}/invoice/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/invoice/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/invoice/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}/edit`,
      },
    },
    post: {
      root: `${ROOTS.DASHBOARD}/post`,
      new: `${ROOTS.DASHBOARD}/post/new`,
      details: (title: string) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}`,
      edit: (title: string) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}`,
        edit: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}/edit`,
      },
    },
    order: {
      root: `${ROOTS.DASHBOARD}/order`,
      details: (id: string) => `${ROOTS.DASHBOARD}/order/${id}`,
      demo: {
        details: `${ROOTS.DASHBOARD}/order/${MOCK_ID}`,
      },
    },
    job: {
      root: `${ROOTS.DASHBOARD}/job`,
      new: `${ROOTS.DASHBOARD}/job/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/job/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/job/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/job/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/job/${MOCK_ID}/edit`,
      },
    },
    tour: {
      root: `${ROOTS.DASHBOARD}/tour`,
      new: `${ROOTS.DASHBOARD}/tour/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/tour/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/tour/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/tour/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/tour/${MOCK_ID}/edit`,
      },
    },
  },
};
