/*
import { HomeView } from 'src/sections/home/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Minimals UI: The starting point for your next project',
  description:
    'The starting point for your next project with Minimal UI Kit, built on the newest version of Material-UI ©, ready to be customized to your style',
};

export default function Page() {
  return <HomeView />;
}
*/

import { CONFIG } from 'src/config-global';

import { AmplifySignInView } from 'src/sections/auth/amplify';

// ----------------------------------------------------------------------

export const metadata = { title: `Sign in | Amplify - ${CONFIG.site.name}` };

export default function Page() {
  return <AmplifySignInView />;
}

